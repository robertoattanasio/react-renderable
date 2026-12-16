import type { InjectProps } from "./inject.type.js";

export const Inject = ({ before = null, after = null, children }: InjectProps) => (
  <>
    {before}
    {children}
    {after}
  </>
);
