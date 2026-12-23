// Sun and moon maths for the house on the homepage. Inlined into the page, so: no imports/exports.
// Low-precision solar position (NOAA), good to about a minute, plenty for a drawing.
const RAD = Math.PI / 180;

function solar(date) {
  const d = date / 864e5 - 10957.5; // days since J2000
  const g = (357.529 + 0.98560028 * d) * RAD;
  const q = 280.459 + 0.98564736 * d;
  const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 0.00000036 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / RAD;
  const eot = ((((q - ra + 180) % 360) + 360) % 360) - 180; // equation of time, in degrees
  return { declination: Math.asin(Math.sin(e) * Math.sin(l)), eot };
}

// Height of the sun above the horizon in degrees.
function sunElevation(date, lat, lon) {
  const { declination, eot } = solar(date);
  const hourAngle = (((date / 864e5) % 1) * 360 - 180 + lon + eot) * RAD;
  const p = lat * RAD;
  return (
    Math.asin(Math.sin(p) * Math.sin(declination) + Math.cos(p) * Math.cos(declination) * Math.cos(hourAngle)) / RAD
  );
}

// Sunrise and sunset (ms since epoch) for the UTC day `date` falls into.
function sunTimes(date, lat, lon) {
  const midnight = Math.floor(date / 864e5) * 864e5;
  const { declination, eot } = solar(midnight + 432e5);
  const noon = midnight + (180 - lon - eot) * 24e4;
  const p = lat * RAD;
  const cos = (Math.sin(-0.833 * RAD) - Math.sin(p) * Math.sin(declination)) / (Math.cos(p) * Math.cos(declination));
  const half = (Math.acos(Math.max(-1, Math.min(1, cos))) / RAD) * 24e4;
  return { sunrise: noon - half, sunset: noon + half };
}

// 0 = new moon, 0.5 = full moon.
function moonPhase(date) {
  const p = ((date - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1;
  return p < 0 ? p + 1 : p;
}
