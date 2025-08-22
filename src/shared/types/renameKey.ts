export type RenameKey<T, Key extends keyof T, NewKey extends string> = Omit<
  T,
  Key
> & {
  // eslint-disable-next-line no-unused-vars
  [P in NewKey]: T[Key];
};
