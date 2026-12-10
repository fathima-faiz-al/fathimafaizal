/**
 * Comprehensive Automated Verification Test for Wedding Invitation Logic
 * (Updated for Fathima & Faizal Nikah)
 */

import assert from 'assert';

console.log('--- Starting Wedding Invitation Logic Verification (Fathima & Faizal) ---');

// 1. Verify Google Maps URL generator
function getGoogleMapsDirectionsUrl(customUrlOrAddress) {
  if (!customUrlOrAddress) return 'https://www.google.com/maps';
  if (customUrlOrAddress.startsWith('http://') || customUrlOrAddress.startsWith('https://')) {
    return customUrlOrAddress;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(customUrlOrAddress.trim())}`;
}

const customLink = "https://maps.app.goo.gl/iisqWh1SnviZx5Ni9";
const directionsUrl = getGoogleMapsDirectionsUrl(customLink);

console.log('[Test 1] Testing Google Maps Direct Share Link...');
assert.strictEqual(directionsUrl, 'https://maps.app.goo.gl/iisqWh1SnviZx5Ni9');
console.log('  ✓ Google Maps short link correctly prioritized: ' + directionsUrl);

// 2. Verify Google Maps Embed URL
function getGoogleMapsEmbedUrl(address) {
  const query = encodeURIComponent(address.trim());
  return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
const venueAddress = "Muhammed Nainar Jumma Pallivasal, Mudaliyarpatti";
const embedUrl = getGoogleMapsEmbedUrl(venueAddress);
console.log('\n[Test 2] Testing Google Maps Embed URL for Mudaliyarpatti...');
assert(embedUrl.startsWith('https://maps.google.com/maps?q='));
assert(embedUrl.includes('Mudaliyarpatti'));
assert(embedUrl.includes('output=embed'));
console.log('  ✓ Embed URL generated successfully: ' + embedUrl);

// 3. Verify Calendar .ICS generator formatting for 30 Dec 2026
console.log('\n[Test 3] Testing RFC 5545 iCalendar generation for 30 Dec 2026...');
function formatDateToIcs(date) {
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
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

const sampleDate = new Date('2026-12-30T10:30:00+05:30');
const formattedIcsDate = formatDateToIcs(sampleDate);
assert(formattedIcsDate.startsWith('20261230'));
assert(formattedIcsDate.endsWith('Z'));
console.log('  ✓ UTC iCalendar Date correctly formatted: ' + formattedIcsDate);

// 4. Verify Countdown Calculation for 30 Dec 2026
console.log('\n[Test 4] Testing Countdown calculation math...');
function calculateTimeRemaining(targetIsoDate, currentMockTime) {
  const target = new Date(targetIsoDate).getTime();
  const now = currentMockTime;
  const difference = target - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isComplete: false };
}

const targetIso = '2026-12-30T10:30:00+05:30';
const nowTime = new Date('2026-11-21T13:30:00+05:30').getTime();
const remaining = calculateTimeRemaining(targetIso, nowTime);

assert(remaining.days >= 38);
assert(!remaining.isComplete);
console.log(`  ✓ Time remaining to 30 Dec 2026: ${remaining.days} Days, ${remaining.hours} Hours, ${remaining.minutes} Mins, ${remaining.seconds} Secs`);

console.log('\n=============================================');
console.log('✅ ALL VERIFICATION TESTS PASSED SUCCESSFULLY!');
console.log('=============================================');
