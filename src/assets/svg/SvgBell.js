import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgBell(props) {
  return (
    <Svg
      width={16}
      height={18}
      viewBox="0 0 16 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M15.504 12.554C15.06 11.79 14.4 9.626 14.4 6.8a6.4 6.4 0 00-12.8 0c0 2.827-.66 4.99-1.105 5.755A1.28 1.28 0 001.6 14.48h3.265a3.2 3.2 0 006.27 0H14.4a1.28 1.28 0 001.104-1.925zM8 15.76a1.92 1.92 0 01-1.81-1.28h3.62A1.92 1.92 0 018 15.76zM1.6 13.2c.616-1.059 1.28-3.513 1.28-6.4a5.12 5.12 0 1110.24 0c0 2.884.662 5.339 1.28 6.4H1.6z"
        fill="#323842"
      />
    </Svg>
  )
}

export default SvgBell
