import { elementWithChildren, elementWithKey } from "./element.helper.js";

import type { GuardProps } from "./guard.type.js";

export const Guard = ({ when, then = null, within, children = null }: GuardProps) => {
  const content = when ? elementWithKey(then, "then") : elementWithKey(children, "children");

  return within ? elementWithChildren(within, content) : content;
};
