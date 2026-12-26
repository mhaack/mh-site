/* Position of the sun over Leipzig, and what that means for a 9.45 kWp roof. */
export const LEIPZIG = { lat: 51.34, lon: 12.37, zone: 'Europe/Berlin' };
export const ROOF_KWP = 9.45;

const rad = Math.PI / 180;
const DAY = 86400000;

/** Elevation of the sun above the horizon in degrees (accurate to a fraction of a degree). */
export const sunElevation = (time, { lat, lon } = LEIPZIG) => {
  const days = time / DAY - 10957.5; // since J2000
  const meanAnomaly = (357.5291 + 0.98560028 * days) * rad;
  const centre = 1.9148 * Math.sin(meanAnomaly) + 0.02 * Math.sin(2 * meanAnomaly);
  const longitude = (280.4665 + 0.98564736 * days + centre) * rad;
  const tilt = 23.4397 * rad;
  const declination = Math.asin(Math.sin(tilt) * Math.sin(longitude));
  const rightAscension = Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude));
  const hourAngle = (280.4606 + 360.9856235 * days + lon) * rad - rightAscension;
  return (
    Math.asin(
      Math.sin(lat * rad) * Math.sin(declination) + Math.cos(lat * rad) * Math.cos(declination) * Math.cos(hourAngle),
    ) / rad
  );
};

/** Clear-sky estimate of the roof's output in kW. A model, not a measurement. */
export const roofPower = (elevation) => (elevation <= 0 ? 0 : ROOF_KWP * 0.8 * Math.sin(elevation * rad) ** 1.2);

/** Home Assistant sends a value every 30 minutes; the rest allows for caching. */
const MAX_AGE = 45 * 60000;

/** Is the measured output recent enough to show? */
export const isFresh = (reading, now) => Number.isFinite(reading?.kw) && Math.abs(now - reading.time) < MAX_AGE;

/** Older than 12 hours: the last value is from the day before, nothing came in today. */
export const isOutdated = (reading, now) => Number.isFinite(reading?.kw) && now - reading.time > 12 * 3600000;

/** Sunrise and sunset (refraction included) between two timestamps, null if there is none. */
export const sunTimes = (from, to, place = LEIPZIG) => {
  const HORIZON = -0.833;
  const step = 300000;
  let rise = null;
  let set = null;
  let previous = sunElevation(from, place) - HORIZON;
  for (let time = from + step; time <= to; time += step) {
    const current = sunElevation(time, place) - HORIZON;
    if (previous < 0 !== current < 0) {
      const crossing = time - (step * current) / (current - previous);
      if (current >= 0) rise ??= crossing;
      else set ??= crossing;
    }
    previous = current;
  }
  return { rise, set };
};

const zoned = (zone) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    hourCycle: 'h23',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  });

/** Month, day and minutes since midnight on the wall clock in Leipzig. */
export const wallClock = (time, zone = LEIPZIG.zone) => {
  const parts = Object.fromEntries(
    zoned(zone)
      .formatToParts(time)
      .map(({ type, value }) => [type, Number(value)]),
  );
  return { month: parts.month, day: parts.day, minutes: parts.hour * 60 + parts.minute, seconds: parts.second };
};

export const clock = (minutes) => {
  const total = Math.round(minutes) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};
