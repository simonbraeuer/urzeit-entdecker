import * as L from 'leaflet';

export function createEmojiIcon(emoji: string, isFound: boolean = false): L.Icon {
  // Create SVG with emoji perfectly centered
  const simpleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="22" fill="${isFound ? '#16a34a' : '#d97706'}" stroke="#fff" stroke-width="3"/>
    <text x="24" y="24" font-size="28" text-anchor="middle" dominant-baseline="central" font-family="Apple Color Emoji, Segoe UI Emoji, sans-serif">${emoji}</text>
  </svg>`;

  const utf8String = unescape(encodeURIComponent(simpleSvg));
  const base64String = btoa(utf8String);
  
  return L.icon({
    iconUrl: `data:image/svg+xml;base64,${base64String}`,
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48],
    tooltipAnchor: [0, -48]
  });
}
