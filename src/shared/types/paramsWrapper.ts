type NextFriendlyParam<T> = {
  // eslint-disable-next-line no-unused-vars
  [K in keyof T]: string;
};

export type ParamsWrapper<T extends Record<string, unknown>> = {
  params: Promise<NextFriendlyParam<T>>;
};
