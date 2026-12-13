"""ORYN Studio lighting snapshot and manual controls.

LED ONLY. No motion, homing, stepper, calibration or playlist interfaces.
Hardware values are reported only when the configured controller supplies them.
"""
import re


def _rgb_color(value):
    if not isinstance(value, str) or not re.fullmatch(r"#[0-9A-Fa-f]{6}", value):
        raise ValueError("Color must be #RRGGBB")
    return value.lower()


def _brightness(value):
    if type(value) is not int or value < 0 or value > 100:
        raise ValueError("Brightness must be an integer percentage 0–100")
    return value


def _rgb_hex(rgb):
    if not isinstance(rgb, (list, tuple)) or len(rgb) < 3:
        return None
    try:
        channels = [int(x) for x in rgb[:3]]
    except (TypeError, ValueError):
        return None
    if any(x < 0 or x > 255 for x in channels):
        return None
    return "#%02x%02x%02x" % tuple(channels)


def normalize_snapshot(provider, raw):
    """Return only grounded, reported values; unavailable fields remain None."""
    base = {"provider": provider, "connected": False, "power": None,
            "color": None, "brightness": None, "effect": None,
            "approximate": True, "message": "Controller not available"}
    if not isinstance(raw, dict):
        return base
    if provider == "wled":
        if "on" not in raw:
            base["message"] = "WLED state does not include power"
            return base
        segments = raw.get("seg") if isinstance(raw.get("seg"), list) else []
        segment = segments[0] if segments and isinstance(segments[0], dict) else {}
        colors = segment.get("col") if isinstance(segment.get("col"), list) else []
        rgb = _rgb_hex(colors[0]) if colors else None
        bri = raw.get("bri")
        brightness = min(100, max(0, round(bri * 100 / 255))) if type(bri) is int and 0 <= bri <= 255 else None
        fx = segment.get("fx")
        dynamic = not (type(fx) is int and fx == 0)
        base.update(connected=True, power=bool(raw["on"]), color=rgb, brightness=brightness,
                    effect=str(fx) if fx is not None else None,
                    approximate=dynamic or len(segments) != 1,
                    message="Animated/multi-zone lighting approximated" if dynamic or len(segments)!=1 else "WLED solid colour reported")
        return base
    base["connected"] = raw.get("connected") is True
    base["message"] = str(raw.get("message") or raw.get("error") or ("Connected" if base["connected"] else "Unavailable"))
    if not base["connected"]:
        return base
    if type(raw.get("power_on")) is bool:
        base["power"] = raw["power_on"]
    elif type(raw.get("is_on")) is bool:
        base["power"] = raw["is_on"]
    bright = raw.get("brightness")
    if type(bright) is int and 0 <= bright <= 100:
        base["brightness"] = bright
    col = raw.get("color")
    if isinstance(col, str) and re.fullmatch(r"#[0-9A-Fa-f]{6}", col):
        base["color"] = col.lower()
    elif provider == "dw_leds":
        colors = raw.get("colors")
        if isinstance(colors, list) and colors and isinstance(colors[0], str):
            try: base["color"] = _rgb_color(colors[0])
            except ValueError: pass
    if provider == "dw_leds":
        base["effect"] = str(raw.get("current_effect")) if raw.get("current_effect") is not None else None
        base["approximate"] = bool(raw.get("effect_running"))
    else:
        base["approximate"] = False
    return base


def read_lighting(provider, interface):
    if provider not in ("wled", "magic_home", "dw_leds") or not interface or not interface.is_configured:
        return normalize_snapshot(provider, {"message": "Configure lighting in Settings"})
    try:
        if provider == "wled":
            import requests
            controller = interface.get_controller()
            # Fixed, configured controller address; this is read-only, not a motion command.
            response = requests.get(controller._get_base_url() + "/state", timeout=2)
            response.raise_for_status()
            return normalize_snapshot(provider, response.json())
        snapshot = normalize_snapshot(provider, interface.check_status())
        if provider == 'magic_home':
            from modules.led.studio_effects import effect_status
            animation = effect_status()
            if animation['active']:
                snapshot['effect'] = animation['id']
                snapshot['approximate'] = True
                snapshot['message'] = 'ORYN slow RGB animation active; preview is approximate'
        return snapshot
    except Exception as exc:
        response = normalize_snapshot(provider, {})
        response["message"] = "Lighting status unavailable: " + str(exc)[:160]
        return response


def apply_lighting(provider, interface, request):
    if provider not in ("wled", "magic_home", "dw_leds") or not interface or not interface.is_configured:
        raise ValueError("No supported LED controller configured")
    if not isinstance(request, dict):
        raise ValueError("Invalid lighting request")
    action = request.get("action")
    controller = interface.get_controller()
    if action == "power":
        if type(request.get("on")) is not bool:
            raise ValueError("Power must be true or false")
        response = controller.set_power(1 if request["on"] else 0)
        if not response.get("connected"):
            raise RuntimeError(str(response.get("message") or response.get("error") or "LED power command failed"))
        return {"accepted": True}
    if action != "solid":
        raise ValueError("Lighting action must be power or solid")
    color = _rgb_color(request.get("color"))
    brightness = _brightness(request.get("brightness"))
    rgb = tuple(bytes.fromhex(color[1:]))
    if provider == "wled":
        response = controller.set_color(*rgb)
        if not response.get("connected"):
            raise RuntimeError("WLED colour request failed")
        response = controller.set_brightness(round(255 * brightness / 100))
    elif provider == "magic_home":
        response = controller.set_color(*rgb, brightness=brightness)
    else:
        response = controller.set_color(*rgb)
        if response.get("connected"):
            response = controller.set_brightness(brightness)
    if not response.get("connected"):
        raise RuntimeError(str(response.get("message") or response.get("error") or "LED brightness request failed"))
    return {"accepted": True}
