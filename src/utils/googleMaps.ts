/**
 * Utility functions for Google Maps integration and directions.
 */

/**
 * Returns a universal Google Maps directions URL for Android, iOS and Desktop browsers.
 * If a custom short link (e.g. https://maps.app.goo.gl/...) is provided, it uses it directly.
 */
export function getGoogleMapsDirectionsUrl(customUrlOrAddress: string): string {
  if (!customUrlOrAddress) return 'https://www.google.com/maps';
  if (customUrlOrAddress.startsWith('http://') || customUrlOrAddress.startsWith('https://')) {
    return customUrlOrAddress;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(customUrlOrAddress.trim())}`;
}

/**
 * Returns a responsive Google Maps embed URL that works without requiring an API key.
 */
export function getGoogleMapsEmbedUrl(address: string): string {
  const query = encodeURIComponent(address.trim());
  return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

/**
 * Copies text (e.g. venue address) to system clipboard with fallback support.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    }
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
}
