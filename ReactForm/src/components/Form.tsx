import { FormContext } from "./formContext";
import useForm from "./useForm";

interface FormProps<T extends Record<string, T[keyof T]>> {
  initialValues?: T;
  onSubmit?: (values: T) => void;
  validate?: (values: T) => Partial<Record<keyof T, string>>;
  children:
    | React.ReactNode
    | ((formState: ReturnType<typeof useForm<T>>) => React.ReactNode);
}

const Form = <T extends Record<string, T[keyof T]>>({
  initialValues,
  onSubmit,
  validate,
  children,
}: FormProps<T>) => {
  const formState = useForm<T>({ initialValues, onSubmit, validate });
  return (
    <FormContext value={formState}>
      <form onSubmit={formState.handleSubmit}>
        {typeof children === "function" ? children(formState) : children}
        <button type="submit">Add User</button>
      </form>
    </FormContext>
  );
};

export default Form;
