// Tailwind utilities for city surfaces and interactions.
export default [
  // .city-map-hero
  String.raw`city-001:relative city-001:isolate city-001:w-full city-001:[height:clamp(560px,_70dvh,_800px)] city-001:overflow-hidden city-001:[border:1px_solid_#27272a] city-001:[border-radius:24px] city-001:[background:#18181b] city-001:[box-shadow:0_24px_65px_#0002]`,
  // .city-map-hero__topline
  String.raw`city-002:absolute city-002:[inset:20px_20px_auto] city-002:[z-index:3] city-002:flex city-002:items-center city-002:justify-between`,
  // .city-map-hero__eyebrow
  String.raw`city-003:flex city-003:items-center city-003:[gap:8px] city-003:[padding:9px_12px] city-003:[color:#fbbf24] city-003:[background:#09090be8] city-003:[border:1px_solid_#fbbf2433] city-003:[border-radius:100px] city-003:[font-size:9px] city-003:font-bold city-003:[letter-spacing:.14em]`,
  // .city-map-hero__eyebrow > span
  String.raw`city-004:[width:5px] city-004:[height:5px] city-004:rounded-full city-004:[background:#fbbf24]`,
  // .city-map-hero__pause
  String.raw`city-005:grid city-005:[place-items:center] city-005:[width:34px] city-005:[height:34px] city-005:rounded-full city-005:[background:#09090be8] city-005:[border:1px_solid_#52525b66] city-005:[color:#fbbf24]`,
  // .city-map-hero__pause:focus-visible
  String.raw`city-006:[outline:2px_solid_#fbbf24] city-006:[outline-offset:4px]`,
  // .city-map-hero__map
  String.raw`city-007:absolute city-007:w-full city-007:h-full city-007:top-0 city-007:left-0 city-007:[overflow:visible]`,
  // .city-map-hero__map [data-booking]
  String.raw`city-008:[transition:opacity_180ms_ease]`,
  // .city-map-hero__vignette
  String.raw`city-009:absolute city-009:inset-0 city-009:pointer-events-none city-009:[background:linear-gradient(to_bottom,_#09090b22,_transparent_16%,_transparent_51%,_#09090be6_80%,_#09090b_100%)]`,
  // .city-map-hero__copy
  String.raw`city-010:absolute city-010:[inset:auto_32px_30px] city-010:[color:#fafafa]`,
  // .city-map-hero__metadata
  String.raw`city-011:flex city-011:items-center city-011:flex-wrap city-011:[gap:12px] city-011:[margin-bottom:13px]`,
  // .city-map-hero__metadata > span:first-child
  String.raw`city-012:flex city-012:[gap:7px] city-012:items-center city-012:[color:#fbbf24] city-012:[font-size:9px] city-012:font-bold city-012:[letter-spacing:.12em]`,
  // .city-map-hero__demo
  String.raw`city-013:[font-size:9px] city-013:[color:#c4c4cc]`,
  // .city-map-hero__copy h3
  String.raw`city-014:[font-size:clamp(25px,_2.5vw,_42px)] city-014:font-extrabold city-014:[letter-spacing:-.045em] city-014:[line-height:1.08] city-014:m-0`,
  // .city-map-hero__copy h3 span
  String.raw`city-015:[color:#fbbf24]`,
  // .city-map-hero__copy p
  String.raw`city-016:[font-size:12px] city-016:[color:#d4d4d8] city-016:[margin:12px_0_0] city-016:[line-height:1.5]`,
  // .city-map-hero__copy
  String.raw`city-017:[inset:auto_42px_36px]`,
  // .city-map-hero
  String.raw`city-018:[height:500px] city-018:[border-radius:22px]`,
  // .city-map-hero__map
  String.raw`city-019:[width:150%] city-019:[left:-25%] city-019:[height:365px] city-019:[top:30px]`,
  // .city-map-hero__copy
  String.raw`city-020:[inset:auto_22px_25px]`,
  // .city-map-hero__metadata
  String.raw`city-021:[gap:5px] city-021:flex-col city-021:[align-items:flex-start]`,
  // .city-map-hero__metadata > span:first-child
  String.raw`city-022:[font-size:8px]`,
  // .city-map-hero__copy h3
  String.raw`city-023:[font-size:29px]`,
  // .city-map-hero__vignette
  String.raw`city-024:[background:linear-gradient(to_bottom,_#09090b22,_transparent_18%,_transparent_46%,_#09090bed_76%,_#09090b)]`,
  // .city-map-hero__map [data-booking]
  String.raw`city-025:transition-none`,
  // .city-map-hero[data-theme="light"]
  String.raw`city-026:[background:#f8fafc] city-026:[border-color:#cbd5e1] city-026:[box-shadow:0_20px_50px_#0f172a14]`,
  // .city-map-hero[data-theme="light"] :is(.city-map-hero__eyebrow, .city-map-hero__pause)
  String.raw`city-027:[background:#fffffff5] city-027:[color:#0f172a] city-027:[border-color:#0f172a1f] city-027:[box-shadow:0_2px_8px_#0f172a26]`,
  // .city-map-hero[data-theme="light"]
  String.raw`city-028:[container-type:inline-size]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__vignette
  String.raw`city-029:[background:linear-gradient(transparent_75%,_#0f172a22)]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy
  String.raw`city-030:[inset:auto_auto_24px_24px] city-030:[width:fit-content] city-030:[max-width:calc(100%_-_48px)] city-030:[padding:22px_26px] city-030:[color:#0f172a] city-030:[background:#fffffff7] city-030:[border:1px_solid_#fff] city-030:[border-radius:18px] city-030:[box-shadow:0_6px_24px_#0f172a24,_0_1px_3px_#0f172a12]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__metadata
  String.raw`city-031:[gap:8px] city-031:[margin-bottom:10px] city-031:items-center city-031:[flex-direction:row]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__metadata > span:first-child
  String.raw`city-032:[color:#334155] city-032:[font-size:10px] city-032:[letter-spacing:.09em]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__metadata i
  String.raw`city-033:[background:#fbbf24] city-033:[color:#111827] city-033:[font-size:14px] city-033:[padding:2px_5px] city-033:[border-radius:6px]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__demo
  String.raw`city-034:[font-size:11px] city-034:[color:#475569]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy h3
  String.raw`city-035:[font-size:clamp(24px,_3.3cqw,_40px)] city-035:[line-height:1.13]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy h3 span
  String.raw`city-036:[color:inherit] city-036:[background:linear-gradient(transparent_76%,_#ffcf48_76%_94%,_transparent_94%)] city-036:[box-decoration-break:clone] city-036:[-webkit-box-decoration-break:clone]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy p
  String.raw`city-037:[color:#475569] city-037:[font-size:13px] city-037:[margin-top:10px]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy
  String.raw`city-038:[inset:auto_0_0] city-038:w-full city-038:[max-width:none] city-038:[border-radius:0] city-038:[padding:18px_5cqw_20px] city-038:[background:#fff]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__map
  String.raw`city-039:top-0 city-039:h-full city-039:w-full city-039:left-0`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy h3
  String.raw`city-040:[font-size:clamp(19px,_7.6cqw,_28px)]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__copy p
  String.raw`city-041:[font-size:12px] city-041:[text-wrap:balance]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__topline
  String.raw`city-042:[inset:9px_12px_auto]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__eyebrow
  String.raw`city-043:[padding:6px_10px]`,
  // .city-map-hero[data-theme="light"] .city-map-hero__map
  String.raw`city-044:[height:min(100%,_max(380px,_120cqw))] city-044:[left:-13%]`,
].join(" ");
