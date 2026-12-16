# ORYN Studio CP2Z — Existing connection shown automatically

## Owner evidence
The Dec 15 23:51 recording starts on ORYN Calibration with the Pi already reporting **Connection: Connected**, port `/dev/ttyUSB0`, firmware GRBL 1.1h, and the topbar **Controller connected**. The same page misleadingly shows an unselected **Select serial port** field and an active **Connect** button. That contradicts the backend's already-established startup connection and can invite redundant controller initialization.

## Corrected behavior
- The Pi background startup auto-connect and HOME logic remains the sole owner of the connection/motion.
- When backend status reports the controller connected, Calibration says **Controller connected**, displays the actual port and firmware, hides manual port selection and normal **Connect**, and offers only refresh plus an explicit Advanced Disconnect control.
- If backend status reports disconnected, manual port selection and connection remain available as a fallback. No browser refresh triggers motor motion or controller reconnection.
- `frontend/v2-native` and `static/dist` are mirrored, and index cache versions are updated.
- No Raspberry Pi motor, calibration, HOME, pattern/queue, cleaning, lighting, or connection backend files changed.

## Validation
- Existing offline `tests/motion_contract` and `tests/ui` suite, plus 3 CP2Z assertions.
- Browser-mocked real connection/disconnected display regression.
- Raspberry Pi native acceptance remains pending. A browser screenshot alone cannot prove hardware will remain connected after a USB failure; inspect `/serial_status` and service logs for a real connection loss.
