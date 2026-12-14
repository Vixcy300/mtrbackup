export function formatHourLabel(value) {
  let hours;
  let minutes = '00';

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    hours = value.getHours();
    minutes = String(value.getMinutes()).padStart(2, '0');
  } else if (typeof value === 'string') {
    const isoMatch = value.match(/T(\d{1,2}):(\d{2})/);
    const clockMatch = value.match(/^(\d{1,2}):(\d{2})/);
    const match = isoMatch || clockMatch;

    if (!match) return value;
    hours = Number(match[1]);
    minutes = match[2];
  } else {
    return value;
  }

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;
  return `${String(displayHour).padStart(2, '0')}:${minutes} ${period}`;
}

export function formatTimeRange(from, to) {
  return `${formatHourLabel(from)} – ${formatHourLabel(to)}`;
}
