import { useCallback, useState } from "react";

type Validator<T> = (value: T) => string | undefined;

type FieldConfig<T> = {
  [K in keyof T]: {
    initialValue: T[K];
    validate?: Validator<T[K]>;
  };
};

type FieldState<T> = {
  value: T;
  error: string | undefined;
  touched: boolean;
};

type FormState<T> = {
  [K in keyof T]: FieldState<T[K]>;
};

interface UseFormReturn<T extends Record<string, unknown>> {
  fields: FormState<T>;
  values: T;
  isValid: boolean;
  setValue: <K extends keyof T>(key: K, value: T[K]) => void;
  touchAll: () => void;
  reset: () => void;
}

export function useForm<T extends Record<string, unknown>>(
  config: FieldConfig<T>
): UseFormReturn<T> {
  const buildInitialState = (): FormState<T> => {
    const state = {} as FormState<T>;
    for (const key in config) {
      state[key] = {
        value: config[key].initialValue,
        error: undefined,
        touched: false,
      };
    }
    return state;
  };

  const [fields, setFields] = useState<FormState<T>>(buildInitialState);

  const setValue = useCallback(
    <K extends keyof T>(key: K, value: T[K]) => {
      setFields((prev) => ({
        ...prev,
        [key]: {
          value,
          touched: true,
          error: config[key].validate?.(value),
        },
      }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const touchAll = useCallback(() => {
    setFields((prev) => {
      const next = { ...prev };
      for (const key in config) {
        next[key] = {
          ...prev[key],
          touched: true,
          error: config[key].validate?.(prev[key].value),
        };
      }
      return next;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = useCallback(() => {
    setFields(buildInitialState());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const values = Object.fromEntries(
    Object.entries(fields).map(([k, v]) => [k, (v as FieldState<unknown>).value])
  ) as T;

  const isValid = Object.values(fields).every(
    (f) => !(f as FieldState<unknown>).error
  );

  return { fields, values, isValid, setValue, touchAll, reset };
}
