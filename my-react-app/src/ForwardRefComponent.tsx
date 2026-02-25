import { forwardRef } from 'react'
type Props = {
  placeholder?: string
}
const ForwardRefComponent = forwardRef<HTMLInputElement, Props>((props, ref) => {
  return <input ref={ref} placeholder={props.placeholder} />
})
export default ForwardRefComponent
