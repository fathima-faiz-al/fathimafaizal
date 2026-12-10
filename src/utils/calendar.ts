import type { EventDetail } from '../data/weddingData';

/**
 * Formats a Date object into iCalendar / Google Calendar UTC format: YYYYMMDDTHHmmssZ
 */
function formatDateToIcs(date: Date): string {
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

/**
 * Generates an Add to Google Calendar web link.
 */
export function getGoogleCalendarUrl(event: EventDetail): string {
  const startDate = new Date(event.isoDateTime);
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);

  const startFormatted = formatDateToIcs(startDate);
  const endFormatted = formatDateToIcs(endDate);

  const title = encodeURIComponent(event.title + ' - Fathima & Faizal Nikah');
  const details = encodeURIComponent(
    `${event.description}\n\nVenue: ${event.venue} (${event.hallName || ''})\nAddress: ${event.address}\n\nDress Code: ${event.dressCode || 'Traditional / Modest Attire'}`
  );
  const location = encodeURIComponent(`${event.venue}, ${event.address}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startFormatted}/${endFormatted}&details=${details}&location=${location}`;
}

/**
 * Creates and triggers a download of a standard .ics (iCalendar) file compatible with:
 * Apple Calendar (iOS / macOS), Google Calendar, Outlook, and Android.
 */
export function downloadIcsFile(event: EventDetail): void {
  const startDate = new Date(event.isoDateTime);
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);

  const startFormatted = formatDateToIcs(startDate);
  const endFormatted = formatDateToIcs(endDate);
  const nowFormatted = formatDateToIcs(new Date());

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fathima and Faizal Nikah//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:nikah-${event.id}-${Date.now()}@weddinginvitation.com`,
    `DTSTAMP:${nowFormatted}`,
    `DTSTART:${startFormatted}`,
    `DTEND:${endFormatted}`,
    `SUMMARY:${event.title} - Fathima & Faizal Nikah`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')} - Hall: ${event.hallName || ''}`,
    `LOCATION:${event.venue}, ${event.address}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'DESCRIPTION:Wedding Reminder: Tomorrow is Fathima & Faizal\'s Nikah Ceremony!',
    'ACTION:DISPLAY',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `${event.id}-Fathima-Faizal-Nikah.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(link.href);
}
