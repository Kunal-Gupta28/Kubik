Styling uses Tailwind 3 utilities throughout the application.

- JSX holds page and component utilities.
- foundation.js, day.js, city.js, and recovery.js hold shared descendant utility presets. install.js attaches them to the document root, covering portal content as well.
- tailwind.scopes.js registers ordered selector variants. Each variant matches the selector documented beside its utility preset. Order is intentional because the existing themes have overlapping responsive and interaction overrides.
- tailwind.keyframes.js defines the shimmer and pulse animations used by Tailwind animate utilities.
- index.css contains only Tailwind's three entry directives.
- Leaflet and Remix Icon retain their vendor stylesheets.
- Progress widths are calculated at runtime. Their inline width values remain data bindings, with presentation controlled by Tailwind.

To change a shared visual property, edit its utility preset. Add ordinary Tailwind utilities directly to JSX for new components. Use an arbitrary value only when the design needs a value outside the theme scale. Never add a separate custom stylesheet.
