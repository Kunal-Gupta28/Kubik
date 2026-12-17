// Side panel next to a full height map. On small screens the panel sits as a rounded sheet over the map.
const AppShell = ({ header, footer, map, children }) => (
  <div className="kb h-[100dvh] w-full overflow-hidden flex flex-col lg:flex-row bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50 font-sans">
    <aside className="order-2 lg:order-1 -mt-5 lg:mt-0 rounded-t-[28px] lg:rounded-none h-[62dvh] lg:h-full w-full lg:w-[440px] xl:w-[460px] shrink-0 flex flex-col relative z-20 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-2xl border-t lg:border-t-0 lg:border-r border-neutral-200/80 dark:border-neutral-800/80 overflow-hidden">
      <div className="lg:hidden flex justify-center pt-2.5 pb-1 shrink-0" aria-hidden="true">
        <span className="w-10 h-1 rounded-full bg-neutral-300 dark:bg-neutral-700" />
      </div>
      {header}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">{children}</div>
      {footer && (
        <div className="p-4 sm:p-5 border-t border-neutral-200/80 dark:border-neutral-800/80 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-xl">
          {footer}
        </div>
      )}
    </aside>
    <div className="order-1 lg:order-2 flex-1 min-h-0 relative z-10">{map}</div>
  </div>
);

export default AppShell;
