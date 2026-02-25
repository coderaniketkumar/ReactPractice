import style from "./Button1.module.css";
//This is an example of css module.
const Button1 = () => {
  return (
    <>
      <button type="button" className={style.button}>
        Click me! 1
      </button>
      <button type="button" className="globalButton">
        Click me! 1
      </button>
    </>
  );
};
export default Button1;
