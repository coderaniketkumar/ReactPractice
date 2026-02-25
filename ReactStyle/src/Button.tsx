import { type CSSProperties } from "react";
//This is an example of inline style
const style: CSSProperties = {
  color: "palevioletred",
  backgroundColor: "papayawhip",
};
const Button = () => {
  return (
    <>
      <button type="button" style={style}>
        Click me!
      </button>
      <button type="button" className="globalButton">
        Click me!
      </button>
    </>
  );
};
export default Button;
