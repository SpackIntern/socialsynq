import React from "react";
import Svg, { Path } from "react-native-svg";

const CustomTabBackground = ({ color }: { color: string }) => {
  return (
    <Svg width={75} height={61} viewBox="0 0 75 61">
      <Path
        d="M75 0H0v61c11-8 23-12 37.5-12S64 53 75 61V0Z"
        fill={color}
      />
    </Svg>
  );
};

export default CustomTabBackground;
