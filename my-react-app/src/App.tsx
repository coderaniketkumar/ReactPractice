import type { ComponentType } from 'react'
import './App.css'
import GeolocationContainer from './GeolocationContainer'
import MyComponent from './MyComponent'
import withInnerWidth from './withInnerWidth'
import ControlledForm from './ControlledForm'
type Props = {
  className: string
}
const withClassName = <P extends Props>(Component: ComponentType<P>) => {
  return (props: P) => <Component {...props} className="my-class" />
}
const MyComponentWithClassName = withClassName(MyComponent)
const MyComponentWithInnerWidth = withInnerWidth(MyComponent)
function App() {
  return (
    <>
      <GeolocationContainer></GeolocationContainer>
      <MyComponentWithClassName className="Test-class"></MyComponentWithClassName>
      <MyComponentWithInnerWidth className="Test-class"></MyComponentWithInnerWidth>
      <ControlledForm></ControlledForm>
    </>
  )
}

export default App
