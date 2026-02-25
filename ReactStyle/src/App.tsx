import { useState, type CSSProperties } from "react";
import "./App.css";
import StyeledComponentButton from "./StyledComponentButton";
import List from "./AntiPattern";
const divStyle: CSSProperties = {
  fontSize: 20,
  fontWeight: 800,
  color: "red",
};
function App() {
  const [date, setDate] = useState("");
  const handleDate = () => {
    const date = new Date();
    setDate(date.toLocaleTimeString());
  };
  return (
    <>
      <div style={divStyle}>{date}</div>
      <StyeledComponentButton
        handleClick={() => handleDate()}
        buttonText="Styled Component Button"
      ></StyeledComponentButton>
      <List></List>
    </>
  );
}

export default App;
