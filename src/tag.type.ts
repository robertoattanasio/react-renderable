import type { ComponentProps, ElementType } from "react";

export type TagProps<T extends ElementType = "div", OwnProps = object> = OwnProps & {
  as?: T;
} & Omit<ComponentProps<NoInfer<T>>, "as" | keyof OwnProps>;
