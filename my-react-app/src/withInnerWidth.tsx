import { useState, type ComponentType, useEffect } from 'react'
type Props = {
  innerWidth?: number
}
const withInnerWidth = <P extends Props>(Component: ComponentType<P>) => {
  return (props: P) => {
    const [innerWidth, setInnerWidth] = useState<number | null>(window.innerWidth)
    const handleResize = () => {
      setInnerWidth(window.innerWidth)
    }
    useEffect(() => {
      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }, [])

    return <Component {...props} innerWidth={innerWidth} />
  }
}
export default withInnerWidth
