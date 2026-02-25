import { useState, useRef } from "react";
import { Transition } from "react-transition-group";

function App() {
  const nodeRef = useRef(null);
  const [show, setShow] = useState(false);

  function handleClick() {
    setShow(!show);
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <button onClick={handleClick}>{show ? "Hide" : "Show"}</button>
      <Transition
        nodeRef={nodeRef}
        in={show}
        timeout={300}
        mountOnEnter
        unmountOnExit
      >
        {(state) => (
          <div
            ref={nodeRef}
            style={{
              transition: "opacity 300ms ease-out",
              opacity: state === "entered" ? 1 : 0,
            }}
          >
            <p>Hello, world!</p>
          </div>
        )}
      </Transition>
    </div>
  );
}

export default App;
