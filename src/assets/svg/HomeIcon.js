import * as React from "react"
import { useColorScheme } from "react-native";
import Svg, { Path } from "react-native-svg"
import { Appcolor } from "../../Theme/Colors";

function Home(props) {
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
        d="M20.175 10.59l-7.2-6.794a1.44 1.44 0 00-1.948-.01l-.01.01-7.192 6.793a1.44 1.44 0 00-.465 1.06v8.32c0 .796.645 1.44 1.44 1.44h4.32a1.44 1.44 0 001.44-1.44v-4.32h2.88v4.32c0 .796.645 1.44 1.44 1.44h4.32a1.44 1.44 0 001.44-1.44v-8.32a1.44 1.44 0 00-.465-1.06zm-.975 9.38h-4.32v-4.32a1.44 1.44 0 00-1.44-1.44h-2.88a1.44 1.44 0 00-1.44 1.44v4.32H4.8v-8.32l.01-.01L12 4.85l7.191 6.789.01.009-.001 8.322z"
        fill={themeColors.background}
      />
    </Svg>
  )
}

export default Home