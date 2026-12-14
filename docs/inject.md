# r.inject

Renders something before its children, after them, or both.

```ts
r.inject(props: InjectProps): ReactNode
```

| Prop       | Type        | Required | Default |                              |
| ---------- | ----------- | -------- | ------- | ---------------------------- |
| `before`   | `ReactNode` |          | `null`  | rendered before the children |
| `after`    | `ReactNode` |          | `null`  | rendered after the children  |
| `children` | `ReactNode` |          |         |                              |

## Behavior

- It renders `before`, `children` and `after`, in this order, inside a fragment: no wrapper element.
- What's injected sits next to `children`, never around them.

## Example

```tsx
<r.inject
  after={
    <>
      <Toaster />
      <CookieBanner />
    </>
  }
>
  <App />
</r.inject>
```
