import { Each } from "./each.js";
import { Guard } from "./guard.js";
import { Inject } from "./inject.js";
import { Join } from "./join.js";
import { Portal } from "./portal.js";
import { Repeat } from "./repeat.js";
import { Show } from "./show.js";
import { Switch } from "./switch.js";
import { Tag } from "./tag.js";
import { Wrap } from "./wrap.js";

export const r = {
  guard: Guard,
  show: Show,
  switch: Switch,
  each: Each,
  repeat: Repeat,
  join: Join,
  wrap: Wrap,
  inject: Inject,
  portal: Portal,
  tag: Tag,
};
