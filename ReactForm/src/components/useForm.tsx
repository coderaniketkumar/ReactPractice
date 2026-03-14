import { useCallback, useState } from "react";

interface Props<T extends object> {
  initialValues?: T;
  onSubmit?: (values: T) => void;
  validate?: (values: T) => Partial<Record<keyof T, string>>;
}
const useForm = <T extends object>(props?: Props<T>) => {
  const { initialValues, onSubmit, validate } = props || {};
  const [values, setValues] = useState<T>(initialValues || ({} as T));
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setValues((prevValues) => ({ ...prevValues, [name]: value }));
      if (errors[name as keyof T]) {
        setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }));
      }
    },
    [errors],
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      const { name } = e.target;
      setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));
      if (validate) {
        const validationErrors = validate(values);
        setErrors(validationErrors);
      }
    },
    [values, validate],
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitting(true);
      if (validate) {
        const validationErrors = validate(values);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length === 0) {
          const allTouched = Object.keys(values as T).reduce(
            (acc, key) => ({ ...acc, [key]: true }),
            {} as Record<keyof T, boolean>,
          );
          setTouched(allTouched);
          onSubmit?.(values);
        }
      } else {
        onSubmit?.(values);
      }
    },
    [onSubmit, validate, values],
  );
  const resetForm = useCallback(() => {
    setValues(initialValues || ({} as T));
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);
  const setFormValues = useCallback((newValues: T) => {
    setValues(newValues);
  }, []);
  const setFieldValue = useCallback((field: keyof T, value: T[keyof T]) => {
    setValues((prevValues) => ({ ...prevValues, [field]: value }));
  }, []);
  const setFieldError = useCallback((field: keyof T, error: string) => {
    setErrors((prevErrors) => ({ ...prevErrors, [field]: error }));
  }, []);
  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setFormValues,
    setFieldValue,
    setFieldError,
  };
};
export default useForm;
