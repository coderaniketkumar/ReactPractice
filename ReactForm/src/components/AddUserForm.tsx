import Form from "./Form";
import { useFormContext } from "./formContext";
interface LoginForm {
  name: string;
  email: string;
  password: string;
}
const AddUserForm = () => {
  const validate = (values: LoginForm) => {
    const errors: Partial<Record<keyof LoginForm, string>> = {};
    if (!values.name) {
      errors.name = "Name is required";
    }
    if (!values.email) {
      errors.email = "Email is required";
    }

    if (!values.password) {
      errors.password = "Password is required";
    }

    return errors;
  };
  return (
    <Form
      validate={validate}
      initialValues={{ name: "", email: "", password: "" }}
      onSubmit={(values) => console.log(values)}
    >
      <UserForm />
    </Form>
  );
};

export default AddUserForm;

function UserForm() {
  const formContext = useFormContext();
  return (
    <>
      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={(e) => formContext.handleChange(e)}
        onBlur={(e) => formContext.handleBlur(e)}
        value={String(formContext.values["name"])}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={(e) => formContext.handleChange(e)}
        onBlur={(e) => formContext.handleBlur(e)}
        value={String(formContext.values["email"])}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={(e) => formContext.handleChange(e)}
        onBlur={(e) => formContext.handleBlur(e)}
        value={String(formContext.values["password"])}
      />
    </>
  );
}
