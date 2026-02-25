import { type FC, type SubmitEventHandler, useState, type MouseEvent, useRef } from 'react'
// type Props = {
//   latitude: number | null
//   longitude: number | null
// }
type formType = {
  firstName?: string
  lastName?: string
}
const ControlledForm: FC = () => {
  const [values, setValues] = useState<formType>()
  const timeoutRef = useRef<number | null>(null)
  const handleSubmit: SubmitEventHandler<HTMLFormElement> = e => {
    e.preventDefault()
    console.log(`${JSON.stringify(values)}`)
  }
  const handleChange = ({ target: { name, value } }: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [name]: value })
  }
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    switch (e.type) {
      case 'click':
        if (timeoutRef.current) return
        timeoutRef.current = setTimeout(() => {
          console.log('clicked')
          timeoutRef.current = null
        }, 250)

        break
      case 'dblclick':
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
          timeoutRef.current = null
          console.log('double clicked')
        }
        break
      default:
        console.log('unhandled', e.type)
    }
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name="firstName" onChange={handleChange} />
        <input type="text" name="lastName" onChange={handleChange} />
        <button>Submit</button>
      </form>
      <button type="button" onClick={handleClick} onDoubleClick={handleClick}>
        Click me!
      </button>
    </>
  )
}
export default ControlledForm
