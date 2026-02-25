import type { FC } from 'react'
type Props = {
  className: string
  innerWidth?: number
}
const MyComponent: FC<Props> = ({ className, innerWidth }) => {
  return (
    <>
      <div className={className}>Hello Aniket</div>
      {innerWidth && <div>Window width: {innerWidth}</div>}
    </>
  )
}
export default MyComponent
