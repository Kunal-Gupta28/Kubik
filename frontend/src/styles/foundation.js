// Tailwind utilities for foundation surfaces and interactions.
export default [
  // html, body, #root
  String.raw`foundation-001:[min-height:100dvh] foundation-001:w-full foundation-001:[max-width:100vw] foundation-001:m-0 foundation-001:p-0 foundation-001:box-border foundation-001:![overflow-x:hidden] foundation-001:[transition-property:color,_background-color,_border-color,_text-decoration-color,_fill,_stroke] foundation-001:[transition-timing-function:cubic-bezier(0.4,_0,_0.2,_1)] foundation-001:[transition-duration:500ms]`,
  // body
  String.raw`foundation-002:[--tw-bg-opacity:1] foundation-002:[background-color:rgb(255_255_255_/_var(--tw-bg-opacity,_1))] foundation-002:[--tw-text-opacity:1] foundation-002:[color:rgb(0_0_0_/_var(--tw-text-opacity,_1))] foundation-002:![overflow-x:hidden]`,
  // html.dark body, body.dark
  String.raw`foundation-003:[--tw-bg-opacity:1] foundation-003:[background-color:rgb(0_0_0_/_var(--tw-bg-opacity,_1))] foundation-003:[--tw-text-opacity:1] foundation-003:[color:rgb(255_255_255_/_var(--tw-text-opacity,_1))]`,
  // .no-scrollbar::-webkit-scrollbar
  String.raw`foundation-004:hidden`,
  // .no-scrollbar
  String.raw`foundation-005:[-ms-overflow-style:none] foundation-005:[scrollbar-width:none]`,
  // button, .btn
  String.raw`foundation-006:select-none foundation-006:[transition-property:all] foundation-006:[transition-duration:300ms] foundation-006:[transition-timing-function:cubic-bezier(0.16,1,0.3,1)]`,
  // button:active, .btn:active
  String.raw`foundation-007:![transform:scale(0.96)_translateY(1px)]`,
  // .btn-interactive
  String.raw`foundation-008:relative foundation-008:cursor-pointer foundation-008:overflow-hidden foundation-008:[--tw-shadow:0_1px_2px_0_rgb(0_0_0_/_0.05)] foundation-008:[--tw-shadow-colored:0_1px_2px_0_var(--tw-shadow-color)] foundation-008:[box-shadow:var(--tw-ring-offset-shadow,_0_0_#0000),_var(--tw-ring-shadow,_0_0_#0000),_var(--tw-shadow)] foundation-008:[transition-property:all] foundation-008:[transition-duration:300ms] foundation-008:[transition-timing-function:cubic-bezier(0.16,1,0.3,1)]`,
  // .btn-interactive:hover
  String.raw`foundation-009:[--tw-translate-y:-0.125rem] foundation-009:[transform:translate(var(--tw-translate-x),_var(--tw-translate-y))_rotate(var(--tw-rotate))_skewX(var(--tw-skew-x))_skewY(var(--tw-skew-y))_scaleX(var(--tw-scale-x))_scaleY(var(--tw-scale-y))] foundation-009:[--tw-shadow-colored:0_10px_15px_-3px_var(--tw-shadow-color),_0_4px_6px_-4px_var(--tw-shadow-color)] foundation-009:[box-shadow:var(--tw-ring-offset-shadow,_0_0_#0000),_var(--tw-ring-shadow,_0_0_#0000),_var(--tw-shadow)] foundation-009:[--tw-shadow-color:rgb(245_158_11_/_0.15)] foundation-009:[--tw-shadow:var(--tw-shadow-colored)]`,
  // .btn-interactive:active
  String.raw`foundation-010:[--tw-scale-x:.95] foundation-010:[--tw-scale-y:.95] foundation-010:[transform:translate(var(--tw-translate-x),_var(--tw-translate-y))_rotate(var(--tw-rotate))_skewX(var(--tw-skew-x))_skewY(var(--tw-skew-y))_scaleX(var(--tw-scale-x))_scaleY(var(--tw-scale-y))]`,
  // .btn-shimmer
  String.raw`foundation-011:relative foundation-011:overflow-hidden foundation-011:[will-change:transform]`,
  // .btn-shimmer::before
  String.raw`foundation-012:[content:''] foundation-012:absolute foundation-012:top-0 foundation-012:[left:-150%] foundation-012:w-full foundation-012:h-full foundation-012:[background:linear-gradient(_90deg,_transparent_0%,_rgba(255,_255,_255,_0.4)_50%,_transparent_100%_)] foundation-012:[transform:skewX(-25deg)] foundation-012:transition-none foundation-012:pointer-events-none`,
  // .btn-shimmer:hover::before
  String.raw`foundation-013:animate-[shimmerSweep_0.85s_ease-out]`,
  // .btn-pulse-glow
  String.raw`foundation-014:relative`,
  // .btn-pulse-glow::after
  String.raw`foundation-015:[content:''] foundation-015:absolute foundation-015:[inset:-3px] foundation-015:[border-radius:inherit] foundation-015:[background:radial-gradient(circle,_rgba(245,_158,_11,_0.4)_0%,_transparent_70%)] foundation-015:opacity-0 foundation-015:[transition:opacity_0.3s_ease] foundation-015:pointer-events-none foundation-015:[z-index:-1]`,
  // .btn-pulse-glow:hover::after
  String.raw`foundation-016:opacity-100 foundation-016:animate-[pulseGlow_2s_infinite_ease-in-out]`,
  // .btn-icon-slide .btn-icon-target
  String.raw`foundation-017:[transition-property:transform] foundation-017:[transition-duration:300ms] foundation-017:[transition-timing-function:cubic-bezier(0.16,1,0.3,1)]`,
  // .btn-icon-slide:hover .btn-icon-target
  String.raw`foundation-018:[transform:translateX(4px)]`,
  // .btn-icon-spin:hover .btn-spin-target
  String.raw`foundation-019:[transform:rotate(180deg)] foundation-019:[transition:transform_0.5s_ease]`,
  // .btn-glass
  String.raw`foundation-020:[border-width:1px] foundation-020:[border-color:rgb(228_228_231_/_0.5)] foundation-020:[background-color:rgb(255_255_255_/_0.1)] foundation-020:[--tw-backdrop-blur:blur(12px)] foundation-020:[-webkit-backdrop-filter:var(--tw-backdrop-blur)_var(--tw-backdrop-brightness)_var(--tw-backdrop-contrast)_var(--tw-backdrop-grayscale)_var(--tw-backdrop-hue-rotate)_var(--tw-backdrop-invert)_var(--tw-backdrop-opacity)_var(--tw-backdrop-saturate)_var(--tw-backdrop-sepia)] foundation-020:[backdrop-filter:var(--tw-backdrop-blur)_var(--tw-backdrop-brightness)_var(--tw-backdrop-contrast)_var(--tw-backdrop-grayscale)_var(--tw-backdrop-hue-rotate)_var(--tw-backdrop-invert)_var(--tw-backdrop-opacity)_var(--tw-backdrop-saturate)_var(--tw-backdrop-sepia)] foundation-020:[transition-property:all] foundation-020:[transition-timing-function:cubic-bezier(0.4,_0,_0.2,_1)] foundation-020:[transition-duration:300ms]`,
  // .btn-glass:hover
  String.raw`foundation-021:[border-color:rgb(245_158_11_/_0.5)] foundation-021:[background-color:rgb(255_255_255_/_0.2)]`,
  // .btn-glass:active
  String.raw`foundation-022:[--tw-scale-x:.95] foundation-022:[--tw-scale-y:.95] foundation-022:[transform:translate(var(--tw-translate-x),_var(--tw-translate-y))_rotate(var(--tw-rotate))_skewX(var(--tw-skew-x))_skewY(var(--tw-skew-y))_scaleX(var(--tw-scale-x))_scaleY(var(--tw-scale-y))]`,
  // .btn-glass
  String.raw`foundation-023:[border-color:rgb(39_39_42_/_0.8)] foundation-023:[background-color:rgb(24_24_27_/_0.6)]`,
  // .btn-glass:hover
  String.raw`foundation-024:[border-color:rgb(245_158_11_/_0.5)] foundation-024:[background-color:rgb(39_39_42_/_0.8)]`,
  // select, .select-custom
  String.raw`foundation-025:![appearance:none] foundation-025:![-webkit-appearance:none] foundation-025:![-moz-appearance:none] foundation-025:![background-image:url('/images/select-chevron.svg')] foundation-025:![background-repeat:no-repeat] foundation-025:![background-position:right_0.75rem_center] foundation-025:![background-size:1rem_1rem] foundation-025:![padding-right:2.25rem] foundation-025:cursor-pointer`,
  // select option
  String.raw`foundation-026:![background-color:#14141b] foundation-026:![color:#ffffff] foundation-026:![padding:10px_14px] foundation-026:![font-size:13px] foundation-026:!font-semibold`,
  // html:not(.dark) select option
  String.raw`foundation-027:![background-color:#ffffff] foundation-027:![color:#0f172a]`,
  // .osm-dark .leaflet-tile-pane
  String.raw`foundation-028:[filter:invert(1)_hue-rotate(180deg)_brightness(0.9)_contrast(0.9)]`,
  // .kb, .kb *, .kb *:hover, .kb *:focus
  String.raw`foundation-029:![box-shadow:none]`,
  // .kb button:active
  String.raw`foundation-030:![transform:scale(0.99)]`,
  // .kb .kb-raised
  String.raw`foundation-031:![box-shadow:0_12px_32px_-8px_rgba(0,_0,_0,_0.25)]`,
  // html:not(.dark) .kb input:focus
  String.raw`foundation-032:![box-shadow:none]`,
  // .kb input:focus-visible
  String.raw`foundation-033:outline-none`,
].join(" ");
