import React from 'react';
import { SvgXml } from 'react-native-svg';

const logoSvg = `<svg width="96" height="86" viewBox="0 0 96 86" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0066cc;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0052a3;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <circle cx="48" cy="43" r="40" fill="url(#grad1)" />
  
  <g transform="translate(48, 43)">
    <rect x="-18" y="-12" width="10" height="20" fill="white" stroke="white" stroke-width="1"/>
    <rect x="-6" y="-12" width="10" height="20" fill="white" stroke="white" stroke-width="1"/>
    <rect x="6" y="-12" width="10" height="20" fill="white" stroke="white" stroke-width="1"/>
    
    <path d="M -28 -4 L -20 -4" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
    <polygon points="-18,-4 -22,-2 -22,-6" fill="white"/>
    
    <circle cx="0" cy="-4" r="3" fill="white" opacity="0.7"/>
    
    <line x1="-8" y1="8" x2="8" y2="8" stroke="white" stroke-width="2"/>
  </g>
  
  <circle cx="48" cy="68" r="12" fill="white" opacity="0.9"/>
  <text x="48" y="72" font-size="8" font-weight="bold" fill="#0066cc" text-anchor="middle">FLOW</text>
</svg>`;

export const LogoSvg = ({ width = 110, height = 110 }) => {
  return (
    <SvgXml
      xml={logoSvg}
      width={width}
      height={height}
    />
  );
};

export default LogoSvg;

