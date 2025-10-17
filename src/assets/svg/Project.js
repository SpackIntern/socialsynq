import * as React from "react"
import { useColorScheme } from "react-native";
import Svg, { Path } from "react-native-svg"
import { Appcolor } from "../../Theme/Colors";

function Project(props) {
  const isDarkMode = useColorScheme() === "dark";
            const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 21 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M18.66 3.02h-6.24L9.924 1.15A1.45 1.45 0 009.06.86H4.98A1.44 1.44 0 003.54 2.3v1.44H2.1A1.44 1.44 0 00.66 5.18v10.08c0 .795.645 1.44 1.44 1.44h13.76a1.362 1.362 0 001.36-1.36v-1.52h1.52a1.362 1.362 0 001.36-1.36v-8a1.44 1.44 0 00-1.44-1.44zm-2.88 12.24H2.1V5.18h4.08l2.496 1.873c.25.186.553.287.864.288h6.24v7.92zm2.88-2.88h-1.44V7.34a1.44 1.44 0 00-1.44-1.44H9.54L7.044 4.03a1.45 1.45 0 00-.864-.288h-1.2V2.3h4.08l2.496 1.872c.25.186.553.287.864.288h6.24v7.92z"
        fill={themeColors.background}
      />
    </Svg>
  )
}

export default Project