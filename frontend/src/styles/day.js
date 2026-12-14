// Tailwind utilities for day surfaces and interactions.
export default [
  // html:not(.dark)
  String.raw`day-001:[color-scheme:light] day-001:[--canvas:#fffcf5] day-001:[--street-size:min(35vw,_32rem)] day-001:[--cream:radial-gradient(ellipse_at_top_left,_#ffe8a5,_transparent_55%),_linear-gradient(145deg,_#fffbef,_#fffdf8_58%,_#fff0c5)] day-001:[--streets:url('/images/auth-streets.svg')] day-001:[--highlight:linear-gradient(transparent_78%,_#ffcf49_78%_94%,_transparent_94%)] day-001:[--ink:#141d30] day-001:[--muted:#55647a] day-001:[--line:#dce2ea] day-001:[--wash:#eef2f7] day-001:[--gold:#ffc32b] day-001:[--ochre:#915000] day-001:[--pine:#076846] day-001:[--shadow-subtle:0_1px_2px_#13244108,_0_5px_16px_-8px_#13244112] day-001:[--shadow-medium:0_2px_4px_#13244105,_0_12px_30px_-12px_#1324411c] day-001:[--shadow-floating:0_3px_6px_#13244105,_0_20px_54px_-19px_#13244130]`,
  // :where(html:not(.dark)) :is(body, .day-page, .bg-slate-50.min-h-screen, .bg-gray-100.min-h-screen)
  String.raw`day-002:[background-color:var(--canvas)] day-002:[color:var(--ink)]`,
  // :where(html:not(.dark)) :is(.text-neutral-900, .text-gray-900, .text-zinc-900, .text-slate-900)
  String.raw`day-003:[color:var(--ink)]`,
  // :where(html:not(.dark)) :is(.text-neutral-500, .text-gray-500, .text-slate-400, .text-slate-500)
  String.raw`day-004:[color:var(--muted)]`,
  // :where(html:not(.dark)) :is(.bg-slate-100, .bg-neutral-100, .bg-gray-100)
  String.raw`day-005:[background-color:var(--wash)]`,
  // :where(html:not(.dark)) :is(.border-slate-200, .border-gray-200, .border-neutral-200)
  String.raw`day-006:[border-color:var(--line)]`,
  // :where(html:not(.dark)) :is(.text-amber-500, .text-amber-600, .hover\:text-amber-500:hover)
  String.raw`day-007:[color:var(--ochre)]`,
  // :where(html:not(.dark)) i.text-amber-500
  String.raw`day-008:[color:#b56800]`,
  // :where(html:not(.dark)) .text-\[\#06C167\]
  String.raw`day-009:[color:var(--pine)]`,
  // :where(html:not(.dark)) .bg-\[\#06C167\]\/15
  String.raw`day-010:[background-color:#e2f7ed]`,
  // :where(html:not(.dark)) .bg-amber-500\/15.border
  String.raw`day-011:[background-color:#fff3d4]`,
  // :where(html:not(.dark)) .bg-amber-400
  String.raw`day-012:[background-color:var(--gold)]`,
  // html:not(.dark) .day-auth
  String.raw`day-013:[background:radial-gradient(ellipse_at_8%_0%,_#fff5dc_0,_transparent_47%),_linear-gradient(125deg,_#fafbfc_34%,_#edf2f8)]`,
  // html:not(.dark) .day-header
  String.raw`day-014:[background:rgb(255_255_255_/_93%)] day-014:[box-shadow:0_2px_14px_#15254206] day-014:whitespace-nowrap`,
  // html:not(.dark) .day-header nav [aria-current]
  String.raw`day-015:[color:var(--ink)] day-015:[text-decoration:underline_var(--gold)_3px] day-015:[text-underline-offset:8px]`,
  // html:not(.dark) .day-footer
  String.raw`day-016:[background:white] day-016:[color:var(--ink)] day-016:[border-color:var(--line)]`,
  // html:not(.dark) .day-footer .border-b
  String.raw`day-017:[border-color:var(--line)]`,
  // html:not(.dark) .day-footer .text-slate-400
  String.raw`day-018:[color:var(--muted)]`,
  // html:not(.dark) .day-footer :is(.text-white, a:hover)
  String.raw`day-019:[color:var(--ink)]`,
  // html:not(.dark) .day-footer .text-emerald-400
  String.raw`day-020:[color:var(--pine)]`,
  // html:not(.dark) .shadow-soft
  String.raw`day-021:[box-shadow:var(--shadow-subtle)]`,
  // html:not(.dark) .shadow-medium
  String.raw`day-022:[box-shadow:var(--shadow-medium)]`,
  // html:not(.dark) :is(.shadow-floating, .day-panel)
  String.raw`day-023:[box-shadow:var(--shadow-floating)]`,
  // html:not(.dark) :where(.bg-white.border.rounded-3xl, .bg-white.border.rounded-2xl):where(:not(button, a, input, select, textarea, .ring-2, .ring-1, .day-panel))
  String.raw`day-024:[box-shadow:var(--shadow-subtle)]`,
  // html:not(.dark) .day-legal
  String.raw`day-025:[margin-block:clamp(1rem,_4vw,_3rem)] day-025:[padding:clamp(1.5rem,_5vw,_4rem)] day-025:[background:white] day-025:[border:1px_solid_var(--line)] day-025:[border-radius:24px] day-025:[box-shadow:var(--shadow-medium)]`,
  // html:not(.dark) .day-legal p
  String.raw`day-026:[line-height:1.8]`,
  // html:not(.dark) .day-admin :is(td, th)
  String.raw`day-027:[font-variant-numeric:tabular-nums]`,
  // html:not(.dark) .day-admin .text-blue-400
  String.raw`day-028:[color:#205ab1]`,
  // html:not(.dark) :is(.day-admin, .day-captain, .day-history, .day-panel) .text-emerald-400
  String.raw`day-029:[color:var(--pine)]`,
  // html:not(.dark) :is(.day-admin, .day-captain, .day-history, .day-error) .text-zinc-400
  String.raw`day-030:[color:var(--muted)]`,
  // html:not(.dark) :is(input, textarea, select).border:not(.bg-transparent, .border-red-500)
  String.raw`day-031:[background-color:#f7f9fc] day-031:[border-color:#d3dbe6] day-031:[color:var(--ink)] day-031:[transition:border-color_160ms_ease,_background-color_160ms_ease,_box-shadow_160ms_ease]`,
  // html:not(.dark) :is(input, textarea)::placeholder
  String.raw`day-032:[color:#657389] day-032:opacity-100`,
  // html:not(.dark) :is(input, textarea, select).border:not(.border-red-500):focus, html:not(.dark) .day-location:focus-within
  String.raw`day-033:[background-color:white] day-033:[border-color:#bb7900] day-033:[outline:3px_solid_#ffbf243b] day-033:[outline-offset:0] day-033:[box-shadow:none]`,
  // html:not(.dark) :is(a, button, [role="button"], input:not(.border), select:not(.border), textarea:not(.border)):focus-visible
  String.raw`day-034:[outline:2px_solid_#936000] day-034:[outline-offset:3px]`,
  // html:not(.dark) .day-location input:focus-visible
  String.raw`day-035:outline-none`,
  // html:not(.dark) .day-location:not(:focus-within)
  String.raw`day-036:[border-color:var(--line)] day-036:[background:#f6f8fb]`,
  // html:not(.dark) :is(button, a):is(.bg-amber-400, .bg-amber-500, .day-primary)
  String.raw`day-037:[background-color:var(--gold)] day-037:[color:#191709] day-037:[box-shadow:inset_0_0_0_1px_#b472001c,_0_3px_7px_-3px_#ba780042]`,
  // html:not(.dark) :is(button, .btn, .btn-interactive)
  String.raw`day-038:[transition-duration:180ms]`,
  // html:not(.dark) :is(button, a):is(.bg-amber-400, .bg-amber-500, .day-primary):not(:disabled):hover
  String.raw`day-039:[background-color:#ffcf4c] day-039:[box-shadow:inset_0_0_0_1px_#b4720026,_0_6px_15px_-6px_#ac6b0052]`,
  // html:not(.dark) :is(button, .btn):active
  String.raw`day-040:![transform:scale(.985)]`,
  // html:not(.dark) :is(button, a, input, select, textarea, .btn-shimmer::before)
  String.raw`day-041:transition-none day-041:animate-[none] day-041:![transform:none]`,
  // html:not(.dark) :is(.day-admin, .day-captain, .day-history) .text-amber-400
  String.raw`day-042:[color:var(--ochre)]`,
  // html:not(.dark) .day-admin .text-indigo-400
  String.raw`day-043:[color:#5144b4]`,
  // html:not(.dark) .day-auth input.border
  String.raw`day-044:[font-size:.875rem] day-044:[min-height:44px]`,
  // html:not(.dark) .day-auth input + button.text-zinc-400
  String.raw`day-045:[color:var(--muted)]`,
  // html:not(.dark) .day-auth input + button:hover
  String.raw`day-046:[color:var(--ink)]`,
  // html:not(.dark) :is(button, .btn).-translate-y-1\/2:active
  String.raw`day-047:![transform:translateY(-50%)]`,
  // html:not(.dark) .day-auth > .relative.z-10
  String.raw`day-048:[padding-block:4rem_2rem]`,
  // html:not(.dark) .day-header > div
  String.raw`day-049:[padding-inline:2vw]`,
  // html:not(.dark) .day-header :is(nav, div.flex) > * + *
  String.raw`day-050:[margin-left:1.5vw]`,
  // html:not(.dark) .day-header div.flex:last-child > a
  String.raw`day-051:[padding-inline:1.4vw]`,
  // html:not(.dark) .day-header button[aria-pressed]
  String.raw`day-052:[padding:5px]`,
  // html:not(.dark) .day-header button[aria-pressed] span
  String.raw`day-053:hidden`,
  // html:not(.dark) .day-header .mr-2
  String.raw`day-054:[margin-right:0]`,
  // html:not(.dark) .day-header nav
  String.raw`day-055:[font-size:.75rem]`,
  // html:not(.dark) .day-header > div > div:last-child
  String.raw`day-056:[font-size:.75rem]`,
  // html:not(.dark) .day-header > div
  String.raw`day-057:[padding-inline:14px]`,
  // html:not(.dark) .day-header div.flex:last-child > a
  String.raw`day-058:[padding-inline:10px]`,
  // html:not(.dark) .day-header a.group
  String.raw`day-059:[gap:6px]`,
  // html:not(.dark) .day-header a.group span
  String.raw`day-060:m-0 day-060:[font-size:1.125rem]`,
  // html:not(.dark) .day-legal
  String.raw`day-061:[width:calc(100%_-_24px)]`,
  // html:not(.dark) :is(input.border, select.border, textarea.border, .day-auth input.border, .day-location input)
  String.raw`day-062:[font-size:1rem]`,
  // html:not(.dark) .day-header a.group span
  String.raw`day-063:hidden`,
  // html:not(.dark) .day-history, html:not(.dark) .day-history > .fixed
  String.raw`day-064:[background-color:#14233b59]`,
  // html:not(.dark) :is(.day-history, .day-error) .text-zinc-300
  String.raw`day-065:[color:var(--ink)]`,
  // html:not(.dark) :is(.day-history, .day-captain, .day-error) :is(.bg-zinc-800, .bg-zinc-800\/80, .bg-zinc-900\/50, .bg-zinc-950\/90)
  String.raw`day-066:[background-color:var(--wash)] day-066:[border-color:var(--line)]`,
  // html:not(.dark) .day-captain .bg-zinc-700
  String.raw`day-067:[background-color:#cbd4e1]`,
  // html:not(.dark) .day-captain .text-amber-400\/90
  String.raw`day-068:[color:var(--ochre)]`,
  // html:not(.dark) .day-loader
  String.raw`day-069:[background-color:#f6f8fcf2]`,
  // html:not(.dark) .day-loader .text-amber-400
  String.raw`day-070:[color:var(--ochre)]`,
  // html:not(.dark) .day-loader > .rounded-full
  String.raw`day-071:[background:white] day-071:[box-shadow:var(--shadow-medium)]`,
  // html:not(.dark) .day-loader p.text-zinc-100
  String.raw`day-072:[color:var(--ink)]`,
  // html:not(.dark) .day-error
  String.raw`day-073:[background:var(--canvas)]`,
  // html:not(.dark) .day-error > .relative
  String.raw`day-074:[background:white] day-074:[border-color:var(--line)] day-074:[box-shadow:var(--shadow-floating)]`,
  // html:not(.dark) .day-error h1
  String.raw`day-075:[color:var(--ink)]`,
  // html:not(.dark) .day-error .text-red-400
  String.raw`day-076:[color:#b42334]`,
  // html:not(.dark) .day-auth form .grid:has(select)
  String.raw`day-077:[grid-template-columns:1fr]`,
  // html:not(.dark) .day-hero
  String.raw`day-078:[padding-inline:14px]`,
  // html:not(.dark) .day-hero .day-panel
  String.raw`day-079:[padding:16px]`,
  // html:not(.dark) .day-hero input:placeholder-shown
  String.raw`day-080:[padding-right:1rem]`,
  // html:not(.dark) .day-hero .day-panel > .grid button
  String.raw`day-081:[padding-inline:3px]`,
  // html:not(.dark) .day-auth-hero
  String.raw`day-082:[background:var(--cream)] day-082:[color:var(--ink)] day-082:[border-color:#eee6d2] day-082:[padding:5.5rem_clamp(2rem,_5vw,_7rem)_3rem] day-082:[gap:2rem]`,
  // .day-auth-hero::before
  String.raw`day-083:[content:''] day-083:absolute day-083:[inset:0_0_0_35%] day-083:[background:var(--streets)_right_center_/_cover_no-repeat] day-083:[mask-image:linear-gradient(to_right,_transparent,_black_85%)] day-083:[opacity:.65] day-083:pointer-events-none`,
  // .day-auth-hero :is(.text-white, .text-zinc-200)
  String.raw`day-084:[color:var(--ink)]`,
  // .day-auth-hero .text-amber-400
  String.raw`day-085:[color:var(--ochre)]`,
  // .day-auth-hero :is(.text-zinc-400, .text-zinc-500)
  String.raw`day-086:[color:var(--muted)]`,
  // .day-auth-hero .auth-pitch
  String.raw`day-087:[max-width:33rem]`,
  // .day-auth-hero h1
  String.raw`day-088:[max-width:16em] day-088:[font-size:clamp(2rem,_2.65vw,_3rem)] day-088:[line-height:1.13] day-088:[text-wrap:balance]`,
  // .day-auth-hero h1 .text-amber-400, html:not(.dark) .day-mark
  String.raw`day-089:[color:var(--ink)] day-089:[background:var(--highlight)] day-089:[box-decoration-break:clone] day-089:[-webkit-box-decoration-break:clone]`,
  // .day-auth-hero .auth-pitch > p
  String.raw`day-090:[font-size:.9375rem] day-090:[margin-top:1.25rem]`,
  // .day-auth-hero .text-zinc-300
  String.raw`day-091:[color:#334155] day-091:[font-size:.875rem]`,
  // .day-auth-hero .auth-demo
  String.raw`day-092:[background:#ffffffed] day-092:[border-color:#e8dfca] day-092:[box-shadow:var(--shadow-medium)] day-092:flex-wrap`,
  // .day-auth-hero .auth-demo .bg-zinc-900
  String.raw`day-093:[background:#fff5d8]`,
  // .day-auth-hero .auth-demo .truncate
  String.raw`day-094:[white-space:normal] day-094:[overflow-wrap:anywhere]`,
  // .day-auth-hero .auth-demo button[title]:hover
  String.raw`day-095:[background-color:#fff5d8] day-095:[border-color:#f5d77b] day-095:[color:var(--ink)]`,
  // .day-auth-hero::before
  String.raw`day-096:[opacity:.18]`,
  // html:not(.dark) :is(.day-page, .day-home, .day-admin, .day-profile, .day-missing, .day-error, .day-history, .day-captain, .kb > aside)
  String.raw`day-097:[--line:#e7e1d4] day-097:[--wash:#f6f3ec] day-097:[color:var(--ink)]`,
  // html:not(.dark) :is(.day-page, .day-admin, .day-profile, .day-missing, .day-error)
  String.raw`day-098:[background:linear-gradient(to_bottom,_transparent_25rem,_var(--canvas)_56rem),_linear-gradient(90deg,_#fffaf000_50%,_#fff9ebde_68%,_#fff9eb60),_var(--streets)_right_top_/_var(--street-size)_auto_no-repeat,_var(--cream)_top_/_100%_56rem_no-repeat_var(--canvas)]`,
  // html:not(.dark) .day-page > section:first-of-type
  String.raw`day-099:[background:transparent]`,
  // html:not(.dark) .day-home :is(.day-hero, #drive-section)
  String.raw`day-100:[background:linear-gradient(100deg,_#fffaf085,_#fffaf0d9_55%,_transparent),_var(--streets)_left_center_/_auto_115%_no-repeat,_var(--cream)]`,
  // html:not(.dark) .day-home :is(#services, #safety)
  String.raw`day-101:[background:var(--canvas)]`,
  // html:not(.dark) :is(.day-home, .day-page) :is(h1, h2)
  String.raw`day-102:[text-wrap:balance] day-102:[line-height:1.13]`,
  // html:not(.dark) .day-label
  String.raw`day-103:[display:inline-flex] day-103:[padding:.35rem_.875rem] day-103:[margin-bottom:1rem] day-103:[border:1px_solid_#f4d584] day-103:[border-radius:999px] day-103:[background:#fff3d3]`,
  // html:not(.dark) .day-header
  String.raw`day-104:[background-color:#fffefaed]`,
  // html:not(.dark) .day-footer
  String.raw`day-105:[background-color:#fff9ea]`,
  // html:not(.dark) .day-legal > .border-b > span
  String.raw`day-106:[color:var(--ochre)]`,
  // html:not(.dark) :is(.day-page, .day-home, .day-admin, .day-captain) .bg-white.border.rounded-3xl:not(.day-panel, .ring-2)
  String.raw`day-107:[box-shadow:var(--shadow-medium)]`,
  // html:not(.dark) .day-admin tbody tr:hover
  String.raw`day-108:[background-color:#fff9ea]`,
  // html:not(.dark) :is(.kb > aside, .day-captain)
  String.raw`day-109:[background:linear-gradient(transparent,_white_16rem),_var(--cream)]`,
  // html:not(.dark) .kb > aside h2
  String.raw`day-110:[color:var(--ink)] day-110:[font-weight:750] day-110:[text-decoration:underline_#ffcf49_4px] day-110:[text-underline-offset:3px]`,
  // html:not(.dark) .kb > aside [aria-label] > .h-1.bg-neutral-900
  String.raw`day-111:[background:var(--gold)]`,
  // html:not(.dark) .day-profile .day-banner
  String.raw`day-112:[background:linear-gradient(90deg,_#fff7e1b3,_#fffbef50),_var(--streets)_right_18%_/_46%_auto_no-repeat,_var(--cream)]`,
  // html:not(.dark) .day-banner > .absolute
  String.raw`day-113:hidden`,
  // html:not(.dark) .day-banner button
  String.raw`day-114:[background:white] day-114:[color:var(--ink)] day-114:[box-shadow:var(--shadow-subtle)]`,
  // html:not(.dark) .day-banner button:hover
  String.raw`day-115:[background:#ffefbf]`,
  // html:not(.dark) .day-banner button i
  String.raw`day-116:[color:var(--ochre)]`,
  // html:not(.dark) main > .day-panel.fixed, html:not(.dark) .day-history .bg-white.rounded-3xl
  String.raw`day-117:[background:linear-gradient(115deg,_#fff6d9,_#fff_68%)] day-117:[border-color:#e9dbb9]`,
  // html:not(.dark) .day-page > main:not(.day-legal)
  String.raw`day-118:[padding-inline:1rem]`,
  // html:not(.dark) .day-page .day-panel
  String.raw`day-119:[padding:1rem]`,
  // html:not(.dark) .day-page .day-panel input
  String.raw`day-120:[padding-right:.5rem] day-120:[padding-left:2.25rem]`,
  // html:not(.dark) .day-page .day-panel .w-12.shrink-0
  String.raw`day-121:[width:2.5rem]`,
  // html:not(.dark) .day-page .day-panel input::placeholder
  String.raw`day-122:[font-size:.875rem]`,
  // html:not(.dark) :is(.day-page, .day-admin, .day-profile)
  String.raw`day-123:[background:linear-gradient(transparent,_var(--canvas)_27rem),_var(--cream)]`,
  // html:not(.dark) .drive-actions
  String.raw`day-124:flex-col day-124:[gap:.75rem]`,
  // html:not(.dark) .drive-actions > a
  String.raw`day-125:w-full day-125:m-0 day-125:[justify-content:center]`,
  // html:not(.dark) .captain-sheet
  String.raw`day-126:[background:linear-gradient(130deg,_#fff6dc,_white_45%)] day-126:[border-color:#e7dfcd] day-126:[box-shadow:var(--shadow-floating)]`,
  // html:not(.dark) .captain-sheet h2
  String.raw`day-127:[text-wrap:balance] day-127:[line-height:1.25]`,
  // html:not(.dark) .captain-sheet button:disabled
  String.raw`day-128:[opacity:.55] day-128:[cursor:wait]`,
  // html:not(.dark) .captain-sheet input#captain-trip-otp
  String.raw`day-129:[font-size:1.5rem] day-129:[letter-spacing:.35em]`,
].join(" ");
