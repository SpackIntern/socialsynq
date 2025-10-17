import * as React from "react";
import { useColorScheme } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Appcolor } from "../../Theme/Colors";

function SvgDropdown({ color, ...props }) {
  const isDarkMode = useColorScheme() === "dark";
  const themeColors = isDarkMode ? Appcolor.dark : Appcolor.light;

  // Use passed color or fallback to theme color
  const fillColor = color || themeColors.color;

  return (
    <Svg
      width={16}
      height={17}
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M11.546 6.236a.67.67 0 11.948.947l-4.02 4.02a.67.67 0 01-.948 0l-4.02-4.02-.046-.051a.67.67 0 01.943-.942l.05.046L8 9.782l3.546-3.546z"
        fill={fillColor}
      />
    </Svg>
  );
}

export default SvgDropdown;
