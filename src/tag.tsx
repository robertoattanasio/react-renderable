import { createElement } from "react";

import type { ElementType } from "react";
import type { TagProps } from "./tag.type.js";

export const Tag = <T extends ElementType = "div">({ as, children, ...rest }: TagProps<T>) => {
  const Component = as ?? "div";

  return createElement(Component, rest, children);
};

Tag.forward = <T extends ElementType>(props: object, fallback?: ElementType) => {
  const { as, ...rest } = props as { as?: ElementType };

  return { as: as ?? fallback, ...rest } as TagProps<T>;
};
