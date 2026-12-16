import { Fragment, cloneElement, isValidElement } from "react";

import { elementFlatten, elementWithChildren, elementWithKey } from "./element.helper.js";

import type { ReactNode } from "react";
import type { JoinProps } from "./join.type.js";

const joinKeyed = (node: ReactNode, key: string) =>
  isValidElement(node) ? cloneElement(node, { key }) : <Fragment key={key}>{node}</Fragment>;

const joinIsRendered = (node: ReactNode) =>
  node !== null && node !== undefined && node !== "" && typeof node !== "boolean";

const joinTextKey = (node: ReactNode, seen: Map<string, number>) => {
  const text = String(node);
  const count = seen.get(text) ?? 0;

  seen.set(text, count + 1);

  return `text-${count}-${text}`;
};

export const Join = <T,>({ separator = null, items, map, within, children }: JoinProps<T>) => {
  const nodes = (
    items && map
      ? Array.from(items).map((item, index) => elementWithKey(map(item, index), index))
      : elementFlatten(children)
  ).filter(joinIsRendered);
  const seen = new Map<string, number>();
  const content = nodes.length
    ? nodes.flatMap((node, index) => {
        const key = isValidElement(node) ? String(node.key) : joinTextKey(node, seen);

        const keyed = isValidElement(node) ? node : joinKeyed(node, key);

        return index && joinIsRendered(separator) ? [joinKeyed(separator, `separator-${key}`), keyed] : [keyed];
      })
    : null;

  return within ? elementWithChildren(within, content) : content;
};
