import * as React from "react"
import { useColorScheme } from "react-native";
import Svg, { Path } from "react-native-svg"
import { Appcolor } from "../../Theme/Colors";

function Post(props) {
  const isDarkMode = useColorScheme() === "dark";
            const themeColors = isDarkMode ? Appcolor.dark: Appcolor.light;
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M16.2.14H1.8A1.44 1.44 0 00.36 1.58v14.4c0 .796.645 1.44 1.44 1.44h14.4a1.44 1.44 0 001.44-1.44V1.58A1.44 1.44 0 0016.2.14zm0 15.84H1.8V1.58h14.4v14.4zm-2.88-7.2a.72.72 0 01-.72.72H9.72v2.88a.72.72 0 11-1.44 0V9.5H5.4a.72.72 0 010-1.44h2.88V5.18a.72.72 0 111.44 0v2.88h2.88a.72.72 0 01.72.72z"
        fill={themeColors.background}
      />
    </Svg>
  )
}

export default Post
