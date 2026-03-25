export const validators = {
  required:
    (msg = "This field is required") =>
    (value: string) =>
      value.trim() ? undefined : msg,

  email: (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? undefined
      : "Enter a valid email address.",

  minLength:
    (min: number) =>
    (value: string) =>
      value.length >= min ? undefined : `Must be at least ${min} characters.`,

  compose:
    <T>(...fns: Array<(v: T) => string | undefined>) =>
    (value: T): string | undefined => {
      for (const fn of fns) {
        const err = fn(value);
        if (err) return err;
      }
      return undefined;
    },
};
