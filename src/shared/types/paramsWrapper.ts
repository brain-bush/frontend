export type ParamsWrapper<T extends Record<string, unknown>> = {
  params: Promise<T>;
};
