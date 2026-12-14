// Side panel next to a full height map. On small screens the panel sits under the map.
const AppShell = ({ header, footer, map, children }) => (
  <div className="kb h-[100dvh] w-full overflow-hidden flex flex-col lg:flex-row bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50 font-sans">
    <aside className="order-2 lg:order-1 h-[60dvh] lg:h-full w-full lg:w-[420px] shrink-0 flex flex-col relative z-20 border-t lg:border-t-0 lg:border-r border-neutral-200 dark:border-neutral-800">
      {header}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">{children}</div>
      {footer && <div className="p-5 border-t border-neutral-200 dark:border-neutral-800">{footer}</div>}
    </aside>
    <div className="order-1 lg:order-2 flex-1 min-h-0 relative z-10">{map}</div>
  </div>
);

export default AppShell;
