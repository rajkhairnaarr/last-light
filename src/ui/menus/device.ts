/** Why an option cannot work on this device, or null when it can. */
export interface DeviceSignals {
  touch: boolean;
  hasOrientation: boolean;
  secure: boolean;
  hasVibrate: boolean;
  forcedQuality: string | null;
}

export function unavailable(s: DeviceSignals) {
  const touchOnly = s.touch ? null : 'For touch screens';
  return {
    touchControls: touchOnly,
    aimAssist: touchOnly,
    gyro: !s.touch ? 'Needs a phone with a motion sensor'
      : !s.secure ? 'Needs a secure (https) page'
        : !s.hasOrientation ? 'This browser has no motion sensor' : null,
    vibration: !s.hasVibrate ? 'Not supported by this browser' : !s.touch ? 'For phones' : null,
    quality: s.forcedQuality ? `Fixed to ${s.forcedQuality} by the link` : null,
  };
}
