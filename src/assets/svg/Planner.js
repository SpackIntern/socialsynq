import * as React from "react"
import { useColorScheme } from "react-native";
import Svg, { Path } from "react-native-svg"
import { Appcolor } from "../../Theme/Colors";

function Planner(props) {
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
        d="M19.2 4.11h-2.16v-.72a.72.72 0 00-1.44 0v.72H8.4v-.72a.72.72 0 10-1.44 0v.72H4.8a1.44 1.44 0 00-1.44 1.44v14.4c0 .796.645 1.44 1.44 1.44h14.4a1.44 1.44 0 001.44-1.44V5.55a1.44 1.44 0 00-1.44-1.44zM6.96 5.55v.72a.72.72 0 001.44 0v-.72h7.2v.72a.72.72 0 001.44 0v-.72h2.16v2.88H4.8V5.55h2.16zm12.24 14.4H4.8V9.87h14.4v10.08z"
        fill={themeColors.background}
      />
    </Svg>
  )
}

export default Planner
