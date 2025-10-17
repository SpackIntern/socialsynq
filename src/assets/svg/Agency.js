
import * as React from "react"
import { useColorScheme } from "react-native";
import Svg, { Path } from "react-native-svg"
import { Appcolor } from "../../Theme/Colors";

function Agency(props) {
  const isDarkMode = useColorScheme() === "dark";
            const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M11.035 15.19a5.4 5.4 0 10-5.985 0A8.624 8.624 0 00.8 18.582a.72.72 0 101.206.787 7.2 7.2 0 0112.073 0 .72.72 0 001.206-.787 8.624 8.624 0 00-4.25-3.394zm-6.952-4.494a3.96 3.96 0 117.92 0 3.96 3.96 0 01-7.92 0zm18.912 8.883a.72.72 0 01-.996-.21 7.184 7.184 0 00-6.036-3.273.72.72 0 010-1.44 3.96 3.96 0 10-1.47-7.638.72.72 0 11-.536-1.336 5.4 5.4 0 014.998 9.507 8.624 8.624 0 014.25 3.394.72.72 0 01-.21.996z"
        fill={themeColors.background}
      />
    </Svg>
  )
}

export default Agency


