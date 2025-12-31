import React from 'react';
import Svg, { Path } from 'react-native-svg';


const EmailIcon = ({ size = 22, color = "#1A1A1A" }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Paste your <Path> tags from Figma here */}
    <Path 
      d="M3 8L10.89 13.26C11.56 13.71 12.44 13.71 13.11 13.26L21 8M5 19H19C20.1 19 21 18.1 21 17V7C21 5.9 20.1 5 19 5H5C3.9 5 3 5.9 3 7V17C3 18.1 3.9 19 5 19Z" 
      stroke={color} 
      strokeWidth={2} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
  </Svg>
);

export default EmailIcon;