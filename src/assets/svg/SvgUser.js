import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgUser(props) {
  return (
    <Svg
      width={20}
      height={21}
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M13.32 7.39a3.32 3.32 0 10-6.64 0 3.32 3.32 0 006.64 0zm1.66 0a4.98 4.98 0 11-9.96 0 4.98 4.98 0 019.96 0z"
        fill="#323842"
      />
      <Path
        d="M15.81 18.21a5.811 5.811 0 00-5.522-5.804L10 12.4a5.81 5.81 0 00-5.81 5.81.83.83 0 01-1.66 0 7.47 7.47 0 1114.94 0 .83.83 0 11-1.66 0z"
        fill="#323842"
      />
    </Svg>
  )
}

export default SvgUser
