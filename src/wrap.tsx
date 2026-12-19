import type { ReactNode } from "react";

import { elementWithChildren } from "./element.helper.js";
import type { WrapProps } from "./wrap.type.js";

export const Wrap = ({ with: wrappers, when = true, children = null }: WrapProps) => {
  if (!when) return children;

  return wrappers.reduceRight<ReactNode>((inner, wrapper) => elementWithChildren(wrapper, inner), children);
};
