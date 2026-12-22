import * as L from 'leaflet';

export function createEmojiIcon(emoji: string, isFound: boolean = false): L.Icon {
  const html = `
    <div style="
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      background: ${isFound ? '#16a34a' : '#d97706'};
      border-radius: 50%;
      border: 3px solid #fff;
      font-size: 28px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      position: relative;
    ">
      ${emoji}
      ${isFound ? '<span style="position: absolute; top: -6px; right: -6px; background: #fff; color: #16a34a; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">✓</span>' : ''}
    </div>
  `;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
      <foreignObject width="48" height="48" x="0" y="0">
        ${html}
      </foreignObject>
    </svg>
  `;

  // Properly encode UTF-8 for base64
  const utf8String = unescape(encodeURIComponent(svg));
  const base64String = btoa(utf8String);
  
  return L.icon({
    iconUrl: `data:image/svg+xml;base64,${base64String}`,
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -48],
    tooltipAnchor: [0, -48],
    className: 'emoji-icon'
  });
}
