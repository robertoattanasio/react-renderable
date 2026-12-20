# React Renderable

`react-renderable` is a small set of primitives for deciding what to render in React: conditions, cases, lists and wrappers, written as components in the tree. They take plain JSX, add no wrapper nodes and work as Server Components.

Package: [npmjs.com/package/react-renderable](https://www.npmjs.com/package/react-renderable)

Documentation: [dev.robertoattanasio.com/en/react-renderable](https://dev.robertoattanasio.com/en/react-renderable)

## Installation

```sh
npm install react-renderable
```

The package expects React 19 and React DOM 19 in your project; both are peer dependencies. The types need TypeScript 5.7 or newer.

## Usage

Every primitive lives on `r`:

```tsx
import { r } from "react-renderable";

<r.show when={projects.length} fallback={<Empty />}>
  <ul>
    <r.each items={projects} map={(project) => <li key={project.id}>{project.title}</li>} />
  </ul>
</r.show>;
```

## API

- [Slots](./docs/slots.md): the rules every primitive follows: elements, `map`, `within` and keys, evaluation
- [r.guard](./docs/guard.md): renders its children unless a condition holds
- [r.show](./docs/show.md): renders its children when a condition holds, otherwise a fallback
- [r.switch](./docs/switch.md): renders the first case that matches a value
- [r.each](./docs/each.md): renders every item of an iterable
- [r.repeat](./docs/repeat.md): renders something a given number of times
- [r.join](./docs/join.md): puts a separator between children or items
- [r.wrap](./docs/wrap.md): nests its children inside a list of wrappers
- [r.inject](./docs/inject.md): renders something before or after its children
- [r.portal](./docs/portal.md): renders its children into another DOM element
- [r.tag](./docs/tag.md): an element whose tag is chosen with `as`

Upgrading from 1.x: see the migration table in [CHANGELOG.md](./CHANGELOG.md).

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
