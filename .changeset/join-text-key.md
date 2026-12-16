---
"react-renderable": patch
---

`r.join`: a string or a number, as a child or an item, is now keyed by its text (`"text-<n>-<text>"`) instead of its position (`"text-<index>"`). Removing or moving one no longer shifts the keys of the others, so each separator stays with the item it precedes and keeps its state.
