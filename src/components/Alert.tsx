// Props
import React from 'react'
interface AlertProps {
    title?: string,
    size?: "LG" | "MD" | "SM"
    my_function: (i:string) => void
}
function Alert({ title, size = "MD", my_function }: AlertProps) {
  return (
    <div onClick={() => my_function("Hello")} style={{
        fontSize: size == "LG" ? 50 : 15
    }}>{title}</div>
  )
}

export default Alert