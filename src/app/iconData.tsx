import { useState, useMemo, useRef } from "react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Label } from "./components/ui/label";
import { Checkbox } from "./components/ui/checkbox";
import { Switch } from "./components/ui/switch";
import { Slider } from "./components/ui/slider";
import { Progress } from "./components/ui/progress";
import { Badge } from "./components/ui/badge";
import { RadioGroup, RadioGroupItem } from "./components/ui/radio-group";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";

// ─── Design tokens ────────────────────────────────────────────────────────────
const ACCENT = "#5fc8da";
const AMBER  = "#fbbf24";
const GREEN  = "#4ade80";
const PURPLE = "#a78bfa";
const ORANGE = "#fb923c";
const BLUE   = "#60a5fa";
const PINK   = "#f472b6";
const LIME   = "#a3e635";
const SLATE  = "#94a3b8";

export type Cat = "Navigation"|"Display"|"Selection"|"Measure"|"Sketch"|"Modeling"|"Assembly"|"Drawing"|"CAM"|"FEA"|"Ship"|"Production"|"Layer"|"File"|"Edit"|"UI";

export const CAT_COLOR: Record<Cat, string> = {
  Navigation: ACCENT, Display: PURPLE, Selection: AMBER, Measure: GREEN,
  Sketch: "#22d3ee", Modeling: ORANGE, Assembly: BLUE, Drawing: PINK,
  CAM: LIME, FEA: "#34d399", Ship: "#38bdf8", Production: "#c084fc",
  Layer: SLATE, File: "#a3e635", Edit: "#f87171", UI: "#e2e8f0",
};

interface Icon { id: string; label: string; cat: Cat; el: React.ReactNode }

// ─── All Icons ─────────────────────────────────────────────────────────────────
// Premium icons: layered fill + accent color + 3D depth
// Standard icons: clean outlines with depth fills
export const ICONS: Icon[] = [

// ── Navigation (25) ──────────────────────────────────────────────────────────
{ id:"orbit", cat:"Navigation", label:"Orbit",
  el:<><circle cx="10" cy="11" r="6.5" fill="black" fillOpacity=".18" stroke="none"/><circle cx="10" cy="10" r="6.5" fill="currentColor" fillOpacity=".12"/><circle cx="10" cy="10" r="6.5" strokeWidth="1.25"/><circle cx="7.5" cy="7" r="2.5" fill="white" fillOpacity=".07" stroke="none"/><ellipse cx="10" cy="10" rx="6.5" ry="2.8" fill={ACCENT} fillOpacity=".1" stroke={ACCENT} strokeWidth="1.5"/><path d="M15.8 8.5l-1.5 1.2.8 1.6" stroke={ACCENT} strokeWidth="1.4" fill="none" strokeLinecap="round"/><path d="M10 3.5v13M5 5.8a6.5 6.5 0 0 1 10 0" stroke="currentColor" strokeOpacity=".18" strokeWidth=".75" fill="none"/></> },
{ id:"pan", cat:"Navigation", label:"Pan",
  el:<><circle cx="10" cy="10" r="8" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeOpacity=".18" strokeWidth=".75"/><path d="M10 3.5V9M7.5 6 10 3.5l2.5 2.5M10 16.5V11M7.5 14 10 16.5l2.5-2.5M3.5 10H9M6 7.5L3.5 10 6 12.5M16.5 10H11M14 7.5l2.5 2.5L14 12.5" strokeWidth="1.5" fill="none" strokeLinejoin="round"/><circle cx="10" cy="10" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"zoom-in", cat:"Navigation", label:"Zoom In",
  el:<><circle cx="8.5" cy="8.5" r="5.5" fill="currentColor" fillOpacity=".1"/><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13.5 13.5 4 4M6.5 8.5h4M8.5 6.5v4"/></> },
{ id:"zoom-out", cat:"Navigation", label:"Zoom Out",
  el:<><circle cx="8.5" cy="8.5" r="5.5" fill="currentColor" fillOpacity=".1"/><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13.5 13.5 4 4M6.5 8.5h4"/></> },
{ id:"zoom-fit", cat:"Navigation", label:"Zoom Fit",
  el:<><path d="M3.5 7V3.5H7M13 3.5h3.5V7M16.5 13v3.5H13M7 16.5H3.5V13" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 7.5l4 2v3.5L10 15l-4-2V9.5z" fill={ACCENT} fillOpacity=".15" stroke={ACCENT} strokeWidth="1.1" strokeLinejoin="round"/><path d="M10 7.5v7.5M6 9.5l4 2 4-2" stroke={ACCENT} strokeWidth=".8" strokeOpacity=".7" fill="none"/></> },
{ id:"zoom-all", cat:"Navigation", label:"Zoom All",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5" strokeDasharray="2 1.5"/><path d="M10 3v2.5M10 14.5V17M3 10h2.5M14.5 10H17M5.5 5.5l1.5 1.5M13 13l1.5 1.5M14.5 5.5l-1.5 1.5M5.5 14.5l1.5-1.5"/></> },
{ id:"zoom-window", cat:"Navigation", label:"Zoom Window",
  el:<><rect x="3.5" y="3.5" width="8" height="8" rx="1" strokeDasharray="2.5 1.5"/><circle cx="7.5" cy="7.5" r="3.5"/><path d="m11 11 4.5 4.5"/></> },
{ id:"home", cat:"Navigation", label:"Home",
  el:<><path d="M3 10.5 10 3.5l7 7"/><path d="M6 8.5V17h3v-4h2v4h3V8.5"/></> },
{ id:"view-top", cat:"Navigation", label:"Top View",
  el:<><rect x="4" y="8" width="12" height="9" rx="1.5"/><path d="M10 3.5V7M8.5 5 10 3.5l1.5 1.5"/></> },
{ id:"view-bottom", cat:"Navigation", label:"Bottom View",
  el:<><rect x="4" y="3" width="12" height="9" rx="1.5"/><path d="M10 12.5V16M8.5 14.5 10 16l1.5-1.5"/></> },
{ id:"view-front", cat:"Navigation", label:"Front View",
  el:<><rect x="4.5" y="5" width="11" height="11" rx="1.5"/><path d="M2.5 5.5 4.5 7M2.5 14.5 4.5 13"/></> },
{ id:"view-back", cat:"Navigation", label:"Back View",
  el:<><rect x="4.5" y="5" width="11" height="11" rx="1.5"/><path d="M17.5 5.5 15.5 7M17.5 14.5 15.5 13M17.5 10H15"/></> },
{ id:"view-right", cat:"Navigation", label:"Right View",
  el:<><rect x="4.5" y="5" width="11" height="11" rx="1.5"/><path d="M17.5 5.5 15.5 7M17.5 14.5 15.5 13"/></> },
{ id:"view-left", cat:"Navigation", label:"Left View",
  el:<><rect x="4.5" y="5" width="11" height="11" rx="1.5"/><path d="M2.5 5.5 4.5 7M2.5 14.5 4.5 13M2.5 10H5"/></> },
{ id:"isometric", cat:"Navigation", label:"Isometric",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="currentColor" fillOpacity=".28" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" fill="currentColor" fillOpacity=".15" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7L2.5 13.5v-7z" fill="currentColor" fillOpacity=".07" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7" strokeOpacity=".4" strokeWidth=".8"/></> },
{ id:"perspective", cat:"Navigation", label:"Perspective",
  el:<><path d="M10 3 17 7v7L10 18 3 14V7z"/><path d="M10 3v15M3 7l7 4 7-4"/></> },
{ id:"ortho", cat:"Navigation", label:"Orthographic",
  el:<><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/></> },
{ id:"turntable", cat:"Navigation", label:"Turntable",
  el:<><ellipse cx="10" cy="13" rx="6.5" ry="2.5"/><path d="M3.5 9.5A6.5 2.5 0 0 1 10 7M14 5.5l2.5 2-2.5 1.5"/></> },
{ id:"walk-mode", cat:"Navigation", label:"Walk Mode",
  el:<><circle cx="10" cy="4" r="1.5"/><path d="M10 5.5V10l-2 4M10 10l2 3.5M6 16l2-4M12 16l-1-2.5"/></> },
{ id:"fly-mode", cat:"Navigation", label:"Fly Mode",
  el:<><path d="M2 11l6-2 2-6 2 6 6 2-6 2-2 6-2-6z"/><circle cx="10" cy="11" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"split-view", cat:"Navigation", label:"Split View",
  el:<><rect x="2.5" y="3" width="15" height="14" rx="1.5"/><path d="M10 3v14"/></> },
{ id:"named-view", cat:"Navigation", label:"Named View",
  el:<><rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M14 4v5l-1.5-1-1.5 1V4"/></> },
{ id:"reset-view", cat:"Navigation", label:"Reset View",
  el:<><circle cx="10" cy="10" r="7" fill="currentColor" fillOpacity=".08" strokeWidth=".75" strokeOpacity=".35"/><path d="M5 6.5A6 6 0 1 1 4.5 13" strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M3 6l2 .5.5-2.5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M8.5 13V10.5h3V13M7 10.5l3-2.5 3 2.5" stroke={ACCENT} strokeWidth="1.2" fill="none" strokeLinejoin="round"/></> },
{ id:"viewport-new", cat:"Navigation", label:"New Viewport",
  el:<><rect x="2.5" y="3" width="15" height="14" rx="1.5"/><path d="M10 8v4M8 10h4"/></> },
{ id:"measure-3d", cat:"Navigation", label:"3D Measure",
  el:<><path d="M3 15l4-4M3 15h4M3 15v-4"/><path d="M17 5l-4 4M17 5h-4M17 5v4"/><path d="M3 15l14-10"/></> },

// ── Display (22) ─────────────────────────────────────────────────────────────
{ id:"solid", cat:"Display", label:"Solid",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="currentColor" fillOpacity=".32" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" fill="currentColor" fillOpacity=".2" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7L2.5 13.5v-7z" fill="currentColor" fillOpacity=".1" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7" strokeOpacity=".5" strokeWidth=".8"/><path d="M13 4.5L17 6.5 14 8.5" stroke="white" strokeOpacity=".12" strokeWidth=".75" fill="none"/></> },
{ id:"wireframe", cat:"Display", label:"Wireframe",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="none" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" fill="none" strokeWidth="1.25" strokeLinejoin="round"/><path d="M2.5 6.5v7L10 17.5" fill="none" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7" strokeWidth=".9"/><path d="M10 2.5v8M2.5 6.5L10 10.5" stroke="currentColor" strokeOpacity=".35" strokeWidth=".75" strokeDasharray="1.5 1.5" fill="none"/></> },
{ id:"hidden-line", cat:"Display", label:"Hidden Line",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="currentColor" fillOpacity=".08" strokeWidth="1.2" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" fill="currentColor" fillOpacity=".08" strokeWidth="1.2" strokeLinejoin="round"/><path d="M2.5 6.5v7L10 17.5" strokeWidth="1.2"/><path d="M10 2.5v8M2.5 6.5L10 10.5" strokeOpacity=".4" strokeWidth=".75" strokeDasharray="1.5 1.5" fill="none"/><path d="M10 10.5v7" strokeOpacity=".4" strokeDasharray="1.5 1.5"/></> },
{ id:"xray", cat:"Display", label:"X-Ray",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="currentColor" fillOpacity=".06" strokeOpacity=".4" strokeWidth="1" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" fill="currentColor" fillOpacity=".04" strokeOpacity=".3" strokeWidth="1" strokeLinejoin="round"/><path d="M2.5 6.5v7L10 17.5M10 10.5v7M2.5 6.5L10 10.5" strokeOpacity=".3" strokeWidth=".75" strokeDasharray="1.5 1.5" fill="none"/><path d="M10 5L14.5 7.5 10 10 5.5 7.5z" fill={PURPLE} fillOpacity=".2" stroke={PURPLE} strokeWidth="1.2" strokeLinejoin="round"/><path d="M10 10v4.5L14.5 12v-4.5z" fill={PURPLE} fillOpacity=".12" stroke={PURPLE} strokeWidth="1" strokeLinejoin="round"/><path d="M5.5 7.5v4.5L10 14.5" fill="none" stroke={PURPLE} strokeWidth="1" strokeOpacity=".7"/></> },
{ id:"section", cat:"Display", label:"Section",
  el:<><path d="M10 2.5L17.5 6.5v7L10 17.5" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeOpacity=".3" strokeWidth="1" strokeLinejoin="round"/><path d="M2.5 6.5L10 2.5l7.5 4-7.5 4z" fill={ACCENT} fillOpacity=".18" stroke={ACCENT} strokeWidth="1.4" strokeLinejoin="round"/><path d="M4 8.5l12 0M4 10l12 0" stroke={ACCENT} strokeOpacity=".4" strokeWidth=".75"/><path d="M2.5 6.5v7L10 17.5v-7z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M10 10.5v7" strokeWidth=".8"/></> },
{ id:"section-x", cat:"Display", label:"Section X",
  el:<><path d="M10 3v14" strokeWidth="2.5"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeOpacity=".25"/><path d="M3 10h14" strokeOpacity=".3"/></> },
{ id:"section-y", cat:"Display", label:"Section Y",
  el:<><path d="M3 10h14" strokeWidth="2.5"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeOpacity=".25"/></> },
{ id:"section-z", cat:"Display", label:"Section Z",
  el:<><path d="M3 6.5h14" strokeWidth="2.5"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeOpacity=".25"/></> },
{ id:"shaded-wf", cat:"Display", label:"Shaded+Wire",
  el:<><path d="M10 2.5 2 7l8 4.5 8-4.5-8-4.5z" fill="currentColor" fillOpacity=".2" stroke="none"/><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" strokeWidth="1.25" strokeLinejoin="round"/><path d="M2.5 6.5v7L10 17.5" strokeWidth="1.25"/><path d="M10 10.5v7" strokeOpacity=".4"/></> },
{ id:"rendered", cat:"Display", label:"Rendered",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="currentColor" fillOpacity=".32" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" fill="currentColor" fillOpacity=".2" strokeWidth="1.25" strokeLinejoin="round"/><path d="M10 10.5v7L2.5 13.5v-7z" fill="currentColor" fillOpacity=".1" strokeWidth="1.25" strokeLinejoin="round"/><circle cx="5.5" cy="6" r="1.5" fill="currentColor" stroke="none" fillOpacity=".8"/></> },
{ id:"silhouette", cat:"Display", label:"Silhouette",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" strokeWidth="3" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" strokeWidth="3" strokeLinejoin="round"/><path d="M2.5 6.5v7L10 17.5" strokeWidth="3"/></> },
{ id:"face-analysis", cat:"Display", label:"Face Analysis",
  el:<><path d="M10 2.5 2 7v7l8 4.5 8-4.5V7z"/><path d="M10 2.5v7L2 14" fill="currentColor" fillOpacity=".22" stroke="none"/><path d="M10 9.5v9l8-4.5" fill="currentColor" fillOpacity=".1" stroke="none"/><path d="M10 2.5v16M2 7l8 4.5 8-4.5" strokeOpacity=".4"/></> },
{ id:"curvature", cat:"Display", label:"Curvature",
  el:<><path d="M3 14c0-4 4-11 7-11s7 7 7 11"/><path d="M3 14h14"/></> },
{ id:"draft-angle", cat:"Display", label:"Draft Angle",
  el:<><path d="M4 17l12-14"/><path d="M4 17h12"/><path d="M10 13.5a3 3 0 0 0 1.8-1.5"/></> },
{ id:"zebra", cat:"Display", label:"Zebra",
  el:<><ellipse cx="10" cy="10" rx="7" ry="8"/><path d="M5 4.5c2 1.5 2 2.5 0 4M9 3c2 1.5 2 2.5 0 4M13 4.5c2 1.5 2 2.5 0 4M5 12c2 1.5 2 2.5 0 4M9 11c2 1.5 2 2.5 0 4M13 12c2 1.5 2 2.5 0 4" strokeOpacity=".6"/></> },
{ id:"environment", cat:"Display", label:"Environment",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c-2 2-3.5 4.5-3.5 7.5s1.5 5.5 3.5 7.5M10 2.5c2 2 3.5 4.5 3.5 7.5s-1.5 5.5-3.5 7.5"/></> },
{ id:"shadow", cat:"Display", label:"Shadow",
  el:<><rect x="4" y="4" width="10" height="9" rx="1.5"/><ellipse cx="9.5" cy="16" rx="5.5" ry="1.5" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeOpacity=".4"/></> },
{ id:"ao", cat:"Display", label:"AO",
  el:<><circle cx="10" cy="10" r="7.5"/><circle cx="10" cy="10" r="4" fill="currentColor" fillOpacity=".15"/><circle cx="10" cy="10" r="1.8" fill="currentColor" fillOpacity=".35" stroke="none"/></> },
{ id:"transparency", cat:"Display", label:"Transparency",
  el:<><path d="M5 5.5L12 9v6.5L5 12V5.5z" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeOpacity=".4" strokeWidth="1" strokeLinejoin="round"/><path d="M9 3.5L16 7v6.5L9 10V3.5z" fill={ACCENT} fillOpacity=".1" stroke={ACCENT} strokeWidth="1.2" strokeLinejoin="round"/><rect x="14" y="6" width="4" height="1.5" rx=".5" fill="currentColor" fillOpacity=".8" stroke="none"/><rect x="14" y="9" width="4" height="1.5" rx=".5" fill="currentColor" fillOpacity=".5" stroke="none"/><rect x="14" y="12" width="4" height="1.5" rx=".5" fill="currentColor" fillOpacity=".25" stroke="none"/></> },
{ id:"ground-plane", cat:"Display", label:"Ground Plane",
  el:<><path d="M3 13h14"/><path d="M5 13L3 16M10 13v3M15 13l2 3M5 10l-2 3M10 7v6M15 10l2 3" strokeOpacity=".4"/></> },
{ id:"raytraced", cat:"Display", label:"Raytraced",
  el:<><circle cx="10" cy="10" r="5"/><path d="M4 4l2.5 2.5M16 4l-2.5 2.5M10 2v2.5M10 15.5V18M16 16l-2.5-2.5M4 16l2.5-2.5M2.5 10H5M15.5 10H18"/></> },
{ id:"edge-hlt", cat:"Display", label:"Edge Highlight",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" strokeWidth="2.5" strokeLinejoin="round"/><path d="M10 10.5v7l7.5-4v-7z" strokeWidth="2.5" strokeLinejoin="round"/><path d="M2.5 6.5v7L10 17.5" strokeWidth="2.5"/></> },

// ── Selection (15) ───────────────────────────────────────────────────────────
{ id:"select", cat:"Selection", label:"Select",
  el:<><path d="M6 4.5v12l3-3h6L6 4.5z" fill="black" fillOpacity=".15" stroke="none" transform="translate(1,1)"/><path d="M6 4.5v12l3-3h6L6 4.5z" fill="currentColor" fillOpacity=".9" stroke="none"/><path d="M6 4.5l3 3-3 4" stroke="white" strokeOpacity=".22" strokeWidth=".75" fill="none"/><path d="M6 4.5v12l3-3h6L6 4.5z" fill="none" stroke="currentColor" strokeWidth=".5" strokeOpacity=".25" strokeLinejoin="round"/></> },
{ id:"box-select", cat:"Selection", label:"Box Select",
  el:<><circle cx="7" cy="8" r="2.5" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeOpacity=".28" strokeWidth=".75"/><rect x="10" y="6" width="5" height="5" rx=".8" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeOpacity=".28" strokeWidth=".75"/><circle cx="8" cy="14" r="2" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeOpacity=".28" strokeWidth=".75"/><rect x="3.5" y="4" width="13" height="13" rx="1" fill={ACCENT} fillOpacity=".06" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="2.5 1.5"/><circle cx="3.5" cy="4" r="1.5" fill={ACCENT} stroke="#0d1117" strokeWidth=".8"/><circle cx="16.5" cy="4" r="1.5" fill={ACCENT} stroke="#0d1117" strokeWidth=".8"/><circle cx="3.5" cy="17" r="1.5" fill={ACCENT} stroke="#0d1117" strokeWidth=".8"/><circle cx="16.5" cy="17" r="1.5" fill={ACCENT} stroke="#0d1117" strokeWidth=".8"/></> },
{ id:"cross-select", cat:"Selection", label:"Cross Select",
  el:<><path d="M3.5 3.5l13 13M16.5 3.5l-13 13" strokeOpacity=".25"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeDasharray="3 2"/></> },
{ id:"lasso-select", cat:"Selection", label:"Lasso Select",
  el:<><path d="M5 10c0-4 1-6 3-6s4 2 5 5 1 5-1 6-5-1-5-5"/><path d="M10 15l-2 3h5"/></> },
{ id:"paint-select", cat:"Selection", label:"Paint Select",
  el:<><path d="M3.5 16.5l8-12 4 3-8 12"/><path d="M11.5 4.5l4 3"/><path d="M3.5 16.5c1-1 2.5-.5 2.5 1 0 1-1 2-2 2"/></> },
{ id:"isolate", cat:"Selection", label:"Isolate",
  el:<><rect x="2.5" y="3.5" width="5" height="4" rx=".8" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".22" strokeWidth=".75"/><rect x="12.5" y="3.5" width="5" height="4" rx=".8" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".22" strokeWidth=".75"/><rect x="2.5" y="12.5" width="5" height="4" rx=".8" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".22" strokeWidth=".75"/><rect x="12.5" y="12.5" width="5" height="4" rx=".8" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".22" strokeWidth=".75"/><circle cx="10" cy="10" r="4" fill={AMBER} fillOpacity=".2" stroke={AMBER} strokeWidth="1.5"/><circle cx="10" cy="10" r="2" fill={AMBER} fillOpacity=".4" stroke="none"/><path d="M10 5.5V3M10 14.5V17M5.5 10H3M14.5 10H17" stroke={AMBER} strokeWidth=".75" strokeOpacity=".5"/></> },
{ id:"hide", cat:"Selection", label:"Hide",
  el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z" strokeOpacity=".4"/><path d="M3.5 3.5l13 13"/><circle cx="10" cy="10" r="2.5" strokeOpacity=".4"/></> },
{ id:"show-all", cat:"Selection", label:"Show All",
  el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z"/><circle cx="10" cy="10" r="2.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
{ id:"select-all", cat:"Selection", label:"Select All",
  el:<><rect x="3" y="7" width="10" height="10" rx="1.5"/><rect x="7" y="3" width="10" height="10" rx="1.5" strokeOpacity=".4"/><path d="M6 12l2.5 2.5L13 9.5"/></> },
{ id:"invert-sel", cat:"Selection", label:"Invert",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5"/><rect x="3" y="3" width="7" height="7" fill="currentColor" fillOpacity=".2"/><rect x="10" y="10" width="7" height="7" fill="currentColor" fillOpacity=".2"/></> },
{ id:"filter-face", cat:"Selection", label:"Filter: Face",
  el:<><rect x="3.5" y="3.5" width="13" height="13" rx="1.5" strokeOpacity=".3"/><rect x="9.5" y="3.5" width="7" height="6" rx=".5" fill="currentColor" fillOpacity=".2" stroke="none"/><path d="M3.5 3.5h14v13h-14z" strokeOpacity=".3"/></> },
{ id:"filter-edge", cat:"Selection", label:"Filter: Edge",
  el:<><rect x="3.5" y="3.5" width="13" height="13" rx="1.5" strokeOpacity=".2"/><path d="M3.5 10h13" strokeWidth="2.5"/></> },
{ id:"filter-vertex", cat:"Selection", label:"Filter: Vertex",
  el:<><rect x="3.5" y="3.5" width="13" height="13" rx="1.5" strokeOpacity=".2"/><circle cx="10" cy="10" r="2.5" fill="currentColor" fillOpacity=".2"/><circle cx="10" cy="10" r="2.5"/></> },
{ id:"filter-body", cat:"Selection", label:"Filter: Body",
  el:<><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z" fill="currentColor" fillOpacity=".25"/><path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z"/><path d="M10 10.5v7l7.5-4v-7z" fill="currentColor" fillOpacity=".12"/><path d="M10 10.5v7l7.5-4v-7zM2.5 6.5v7L10 17.5v-7z"/></> },
{ id:"sel-similar", cat:"Selection", label:"Select Similar",
  el:<><circle cx="6" cy="10" r="2.5" fill="currentColor" fillOpacity=".2"/><circle cx="6" cy="10" r="2.5"/><circle cx="14" cy="10" r="2.5" strokeDasharray="2 1.5"/></> },

// ── Measure (18) ─────────────────────────────────────────────────────────────
{ id:"ruler", cat:"Measure", label:"Ruler",
  el:<><rect x="2.5" y="7.5" width="15" height="5" rx="1" fill="currentColor" fillOpacity=".12"/><rect x="2.5" y="7.5" width="15" height="5" rx="1"/><path d="M6 7.5v2M9 7.5v3M12 7.5v2M15 7.5v3"/></> },
{ id:"distance", cat:"Measure", label:"Distance",
  el:<><circle cx="4.5" cy="14.5" r="2" fill="currentColor" fillOpacity=".2"/><circle cx="4.5" cy="14.5" r="2"/><circle cx="4.5" cy="14.5" r=".8" fill="currentColor" stroke="none"/><circle cx="15.5" cy="5.5" r="2" fill="currentColor" fillOpacity=".2"/><circle cx="15.5" cy="5.5" r="2"/><circle cx="15.5" cy="5.5" r=".8" fill="currentColor" stroke="none"/><path d="M5.9 13.1L14.1 6.9" stroke={ACCENT} strokeWidth="1.3"/><path d="M4.5 12.5v-1.5M3 13.5l3-2" stroke={ACCENT} strokeWidth="1" strokeOpacity=".6"/><path d="M15.5 7.5v1.5M14 6.5l3 2" stroke={ACCENT} strokeWidth="1" strokeOpacity=".6"/><rect x="7.5" y="8.5" width="5" height="3" rx=".8" fill="#0d1117" stroke={ACCENT} strokeWidth=".75"/></> },
{ id:"angle", cat:"Measure", label:"Angle",
  el:<><path d="M10 15.5L4.5 6" strokeOpacity=".5" strokeWidth="1.25"/><path d="M10 15.5L17 8.5" strokeOpacity=".5" strokeWidth="1.25"/><path d="M7 10.5a5 5 0 0 1 6.5-2.5" fill="none" stroke={ACCENT} strokeWidth="1.5"/><path d="M10 15.5L7 10.5 a5 5 0 0 1 6.5-2.5L10 15.5" fill={ACCENT} fillOpacity=".12" stroke="none"/><circle cx="10" cy="15.5" r="2" fill={ACCENT} fillOpacity=".2" stroke={ACCENT} strokeWidth="1.2"/><circle cx="10" cy="15.5" r=".8" fill={ACCENT} stroke="none"/></> },
{ id:"radius", cat:"Measure", label:"Radius",
  el:<><circle cx="10" cy="10" r="6.5"/><path d="M10 10l5-4"/><circle cx="10" cy="10" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"diameter", cat:"Measure", label:"Diameter",
  el:<><circle cx="10" cy="10" r="6.5"/><path d="M5.5 14.5l9-9"/><path d="M3.5 10h1M15.5 10h1" strokeWidth="1"/></> },
{ id:"area", cat:"Measure", label:"Area",
  el:<><path d="M5 15.5l3-9 4 3 3-5.5 2 11.5H5z" strokeDasharray="2 1.5" fill={GREEN} fillOpacity=".1"/><path d="M5 15.5h13"/></> },
{ id:"volume", cat:"Measure", label:"Volume",
  el:<><path d="M10 3L17.5 7v7L10 18 2.5 14V7z" strokeOpacity=".5"/><path d="M10 3v15M2.5 7l7.5 4 7.5-4" strokeOpacity=".5"/><path d="M7 10h6M10 7v6" strokeOpacity=".4"/></> },
{ id:"surface-area", cat:"Measure", label:"Surface Area",
  el:<><path d="M3 17l4-12 6 4 4-6v14H3z" fill={GREEN} fillOpacity=".1"/><path d="M3 17l4-12 6 4 4-6v14H3z"/></> },
{ id:"cog", cat:"Measure", label:"Center of Gravity",
  el:<><circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="2" fill="currentColor" fillOpacity=".2"/><circle cx="10" cy="10" r="2"/><path d="M10 3v2M10 15v2M3 10h2M15 10h2"/></> },
{ id:"mass-props", cat:"Measure", label:"Mass Properties",
  el:<><path d="M7 17H3v-4l7-10 7 10v4h-4"/><path d="M7 17h6M10 3v4"/><circle cx="10" cy="9" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"min-dist", cat:"Measure", label:"Min Distance",
  el:<><circle cx="4.5" cy="10" r="3"/><circle cx="15.5" cy="10" r="3"/><path d="M7.5 10h5M8.5 8.5 7.5 10l1 1.5M11.5 8.5 12.5 10l-1 1.5"/></> },
{ id:"coordinate", cat:"Measure", label:"Coordinate",
  el:<><path d="M4 16V4M4 16h12" strokeOpacity=".5"/><path d="M4 16l12-12"/><path d="M14 4l2 0v2"/><circle cx="4" cy="16" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"thickness", cat:"Measure", label:"Thickness",
  el:<><path d="M4 5h12M4 15h12"/><path d="M10 5v10M8 7 10 5l2 2M8 13l2 2 2-2"/></> },
{ id:"clash", cat:"Measure", label:"Clash Detection",
  el:<><circle cx="7.5" cy="10" r="5" fill="currentColor" fillOpacity=".08"/><circle cx="7.5" cy="10" r="5"/><circle cx="12.5" cy="10" r="5" fill="currentColor" fillOpacity=".08"/><circle cx="12.5" cy="10" r="5"/><path d="M10 7.5v2M10 11.5v1" strokeWidth="2"/></> },
{ id:"bbox", cat:"Measure", label:"Bounding Box",
  el:<><path d="M3.5 7.5V3.5H7M13 3.5h3.5V7.5M16.5 12.5v4H13M7 16.5H3.5V12.5" strokeDasharray="2 1.5"/><rect x="5.5" y="5.5" width="9" height="9" rx=".5" strokeOpacity=".3"/></> },
{ id:"callout", cat:"Measure", label:"Callout",
  el:<><rect x="8" y="3.5" width="9" height="7" rx="1.5"/><path d="M8 8l-4 5h7.5"/><path d="M10.5 6h4M10.5 8.5h2.5"/></> },
{ id:"angle-3pt", cat:"Measure", label:"Angle 3-Point",
  el:<><circle cx="5" cy="15" r="1.5" fill="currentColor" stroke="none"/><circle cx="10" cy="5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.5" fill="currentColor" stroke="none"/><path d="M5 15l5-10 5 10"/><path d="M7.5 12a4 4 0 0 0 5 0"/></> },
{ id:"measure-3d-t", cat:"Measure", label:"3D Dimension",
  el:<><path d="M3 15l4-4M3 15h4M3 15v-4"/><path d="M17 5l-4 4M17 5h-4M17 5v4"/><path d="M3 15l14-10"/></> },

// ── Sketch (14) ──────────────────────────────────────────────────────────────
{ id:"sk-line", cat:"Sketch", label:"Line",
  el:<><path d="M4 16L16 4"/><circle cx="4" cy="16" r="1.5" fill="currentColor" stroke="none"/><circle cx="16" cy="4" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"sk-arc", cat:"Sketch", label:"Arc",
  el:<><path d="M4 16A8 8 0 0 1 16 4"/><circle cx="4" cy="16" r="1.5" fill="currentColor" stroke="none"/><circle cx="16" cy="4" r="1.5" fill="currentColor" stroke="none"/><circle cx="4" cy="4" r="1" strokeOpacity=".4"/></> },
{ id:"sk-circle", cat:"Sketch", label:"Circle",
  el:<><circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="1.2" fill="currentColor" stroke="none"/><path d="M10 10l5-5" strokeOpacity=".4"/></> },
{ id:"sk-rect", cat:"Sketch", label:"Rectangle",
  el:<><rect x="4" y="6" width="12" height="8" rx="1"/><circle cx="4" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="16" cy="14" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"sk-polygon", cat:"Sketch", label:"Polygon",
  el:<><path d="M10 3l6 4v6l-6 4-6-4V7z"/><circle cx="10" cy="3" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"sk-spline", cat:"Sketch", label:"Spline",
  el:<><path d="M3 14c2-8 4 4 7-2s4 6 7-2"/><circle cx="3" cy="14" r="1.2" fill="currentColor" stroke="none"/><circle cx="17" cy="8" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"sk-point", cat:"Sketch", label:"Point",
  el:<><circle cx="10" cy="10" r="2.5" fill="currentColor" fillOpacity=".2"/><circle cx="10" cy="10" r="2.5"/><path d="M10 4v4M10 12v4M4 10h4M12 10h4" strokeOpacity=".4"/></> },
{ id:"sk-ellipse", cat:"Sketch", label:"Ellipse",
  el:<><ellipse cx="10" cy="10" rx="7.5" ry="4.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
{ id:"sk-trim", cat:"Sketch", label:"Trim",
  el:<><path d="M4 16L16 4"/><path d="M4 4L16 16" strokeDasharray="3 2"/><path d="M11.5 8.5l1 1"/></> },
{ id:"sk-offset", cat:"Sketch", label:"Offset",
  el:<><path d="M4 14C4 10 6 6 10 6s6 4 6 8"/><path d="M6.5 14C6.5 11 8 8.5 10 8.5S13.5 11 13.5 14" strokeOpacity=".5" strokeDasharray="2 1.5"/></> },
{ id:"sk-fillet", cat:"Sketch", label:"Sketch Fillet",
  el:<><path d="M4 4v10h10"/><path d="M4 11.5a2.5 2.5 0 0 0 2.5 2.5"/></> },
{ id:"sk-fix", cat:"Sketch", label:"Fix/Lock",
  el:<><circle cx="10" cy="9" r="4"/><path d="M8 13h4v4H8z"/><path d="M8.5 13v-1.5M11.5 13v-1.5"/></> },
{ id:"sk-construction", cat:"Sketch", label:"Construction",
  el:<><circle cx="10" cy="10" r="7" strokeDasharray="3 2"/><circle cx="10" cy="10" r="1.5" strokeDasharray="2 1" strokeOpacity=".5"/></> },
{ id:"sk-extend", cat:"Sketch", label:"Extend",
  el:<><path d="M4 16L11 9"/><path d="M11 9l6-6" strokeDasharray="2 1.5" strokeOpacity=".5"/><path d="M16 8v-5h-5"/><circle cx="4" cy="16" r="1.2" fill="currentColor" stroke="none"/></> },

// ── Modeling (14) ────────────────────────────────────────────────────────────
{ id:"extrude", cat:"Modeling", label:"Extrude",
  el:<><rect x="3" y="14" width="9.5" height="4" rx=".5" fill={ACCENT} fillOpacity=".2" stroke={ACCENT} strokeWidth="1.2" strokeLinejoin="round"/><path d="M3 14L5 10M12.5 14L14.5 10M3 18L5 14" stroke="currentColor" strokeOpacity=".28" strokeWidth=".9" fill="none"/><path d="M12.5 18L14.5 14" stroke="currentColor" strokeOpacity=".28" strokeWidth=".9"/><path d="M5 10h9.5v4H5z" fill="currentColor" fillOpacity=".28" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M17 10V5" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round"/><path d="M14.8 7.2L17 5l2.2 2.2" stroke={ACCENT} strokeWidth="1.5" fill="none" strokeLinejoin="round"/><path d="M17 10V5" stroke={ACCENT} strokeWidth="4" strokeOpacity=".1" strokeLinecap="round"/></> },
{ id:"revolve", cat:"Modeling", label:"Revolve",
  el:<><path d="M10 2.5v15" stroke={ACCENT} strokeWidth="1.2" strokeDasharray="3 1.5"/><path d="M10 15a5.5 5.5 0 0 1 0-10" fill="currentColor" fillOpacity=".25" stroke="currentColor" strokeWidth="1.25"/><path d="M10 5a5.5 5.5 0 0 0 0 10" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="1.25"/><ellipse cx="10" cy="10" rx="5.5" ry="2" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".75"/><path d="M10 5v10M10 7h4M10 13h3" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/><path d="M3.5 7A7.5 7.5 0 0 0 3.5 13" fill="none" stroke={ACCENT} strokeWidth="1.3" strokeOpacity=".7"/><path d="M2 11l1.5 2 2-1.5" stroke={ACCENT} strokeWidth="1.2" fill="none"/></> },
{ id:"sweep", cat:"Modeling", label:"Sweep",
  el:<><path d="M4 16c0-8 2-12 6-12s6 4 6 12" strokeOpacity=".4"/><rect x="3" y="13" width="5" height="4" rx=".8"/></> },
{ id:"loft", cat:"Modeling", label:"Loft",
  el:<><path d="M6 15h8"/><path d="M4 5h12"/><path d="M6 15l-2-10M14 15l2-10M6 15l4-10M14 15l-4-10" strokeOpacity=".4"/></> },
{ id:"fillet3d", cat:"Modeling", label:"Fillet 3D",
  el:<><path d="M4 4h8v8"/><path d="M4 4v12h12"/><path d="M12 4v5a3 3 0 0 1-3 3H4" stroke={ACCENT} strokeWidth="2"/></> },
{ id:"chamfer3d", cat:"Modeling", label:"Chamfer 3D",
  el:<><path d="M4 4h8l4 4v8H4z"/><path d="M12 4l4 4"/></> },
{ id:"shell", cat:"Modeling", label:"Shell",
  el:<><path d="M10 3L17.5 7v7L10 18 2.5 14V7z"/><path d="M10 5.5 16 8.5v5L10 16.5 4 13.5v-5z" strokeOpacity=".4"/></> },
{ id:"bool-union", cat:"Modeling", label:"Boolean Union",
  el:<><path d="M6 5.5L14 9v7L6 12.5V5.5z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeOpacity=".45" strokeWidth="1" strokeLinejoin="round"/><path d="M3 8.5L11 12v5.5L3 14V8.5z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeOpacity=".45" strokeWidth="1" strokeLinejoin="round"/><path d="M6 5.5L14 9v7L11 12l-8-3.5V8.5L6 5.5z" fill={ACCENT} fillOpacity=".2" stroke={ACCENT} strokeWidth="1.4" strokeLinejoin="round"/><circle cx="15.5" cy="5.5" r="2.5" fill="#0d1117" stroke={ACCENT} strokeWidth="1"/><path d="M14.5 5.5h2M15.5 4.5v2" stroke={ACCENT} strokeWidth="1.2" strokeLinecap="round"/></> },
{ id:"bool-sub", cat:"Modeling", label:"Boolean Subtract",
  el:<><path d="M6 5.5L14 9v7L6 12.5V5.5z" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/><path d="M3 8.5L11 12v5.5L3 14V8.5z" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeOpacity=".5" strokeWidth="1" strokeLinejoin="round" strokeDasharray="2 1.5"/><circle cx="15.5" cy="5.5" r="2.5" fill="#0d1117" stroke={ORANGE} strokeWidth="1"/><path d="M14 5.5h3" stroke={ORANGE} strokeWidth="1.2" strokeLinecap="round"/></> },
{ id:"bool-int", cat:"Modeling", label:"Boolean Intersect",
  el:<><circle cx="8" cy="10" r="5" strokeOpacity=".4"/><circle cx="12" cy="10" r="5" strokeOpacity=".4"/><path d="M10 5.5a5 5 0 0 1 0 9M10 5.5a5 5 0 0 0 0 9" fill="currentColor" fillOpacity=".2"/></> },
{ id:"mirror3d", cat:"Modeling", label:"Mirror",
  el:<><path d="M10 2v16" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/><path d="M10 2v16" stroke={ACCENT} strokeWidth="5" strokeOpacity=".08" strokeLinecap="round"/><path d="M3.5 7L8 9.5V15L3.5 12.5V7z" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/><path d="M16.5 7L12 9.5V15l4.5-2.5V7z" fill={ACCENT} fillOpacity=".12" stroke={ACCENT} strokeWidth="1.2" strokeOpacity=".7" strokeLinejoin="round"/></> },
{ id:"linear-arr", cat:"Modeling", label:"Linear Array",
  el:<><rect x="2.5" y="7.5" width="4" height="5" rx=".8"/><rect x="8" y="7.5" width="4" height="5" rx=".8" strokeOpacity=".7"/><rect x="13.5" y="7.5" width="4" height="5" rx=".8" strokeOpacity=".4"/></> },
{ id:"circular-arr", cat:"Modeling", label:"Circular Array",
  el:<><circle cx="10" cy="4" r="2"/><circle cx="15.2" cy="7" r="2" strokeOpacity=".7"/><circle cx="15.2" cy="13" r="2" strokeOpacity=".5"/><circle cx="10" cy="16" r="2" strokeOpacity=".3"/><circle cx="10" cy="10" r="1.5" strokeDasharray="2 2" strokeOpacity=".4"/></> },

// ── Assembly (12) ────────────────────────────────────────────────────────────
{ id:"mate-concentric", cat:"Assembly", label:"Concentric",
  el:<><circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="3.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
{ id:"mate-coincident", cat:"Assembly", label:"Coincident",
  el:<><path d="M3 7h14M3 13h14"/><circle cx="10" cy="7" r="1.5" fill="currentColor" stroke="none"/><circle cx="10" cy="13" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"mate-parallel", cat:"Assembly", label:"Parallel",
  el:<><path d="M5 5l3 10M12 5l3 10"/></> },
{ id:"mate-fixed", cat:"Assembly", label:"Fixed",
  el:<><rect x="4.5" y="9" width="11" height="8" rx="1.5"/><path d="M7 9V7a3 3 0 0 1 6 0v2"/><circle cx="10" cy="13" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"explode-asm", cat:"Assembly", label:"Explode View",
  el:<><rect x="7.5" y="7.5" width="5" height="5" rx=".5"/><path d="M4.5 4.5l2.5 2.5M15.5 4.5l-2.5 2.5M4.5 15.5l2.5-2.5M15.5 15.5l-2.5-2.5"/></> },
{ id:"bom", cat:"Assembly", label:"Bill of Materials",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5"/><path d="M3 7h14M3 11h14"/><path d="M8 7v7"/><path d="M5 9.5h2M5 12.5h2M9 9.5h6M9 12.5h6"/></> },
{ id:"interference", cat:"Assembly", label:"Interference",
  el:<><circle cx="8" cy="10" r="4.5"/><circle cx="12" cy="10" r="4.5"/><path d="M10 6.5v7" strokeWidth="2"/></> },
{ id:"gap-analysis", cat:"Assembly", label:"Gap Analysis",
  el:<><path d="M4 5v10M16 5v10"/><path d="M4 10h4M12 10h4"/><path d="M8 8.5V11.5M12 8.5V11.5" strokeDasharray="2 1.5" strokeOpacity=".6"/></> },
{ id:"assembly-tree", cat:"Assembly", label:"Assembly Tree",
  el:<><circle cx="10" cy="4" r="2"/><circle cx="5" cy="14" r="2"/><circle cx="15" cy="14" r="2"/><path d="M10 6v4l-5 2M10 6v4l5 2M10 10v1" strokeOpacity=".7"/></> },
{ id:"animate", cat:"Assembly", label:"Animate",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M8.5 7.5l6 2.5-6 2.5V7.5z" fill="currentColor" fillOpacity=".2"/><path d="M8.5 7.5l6 2.5-6 2.5V7.5z"/></> },
{ id:"constraint", cat:"Assembly", label:"Constraint",
  el:<><path d="M6 10h8M6 7l4 3-4 3"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"rigid", cat:"Assembly", label:"Rigid",
  el:<><rect x="4" y="6" width="12" height="8" rx="2"/><path d="M8 6v8M12 6v8"/></> },

// ── Drawing (12) ─────────────────────────────────────────────────────────────
{ id:"dwg-front", cat:"Drawing", label:"Front View Drw",
  el:<><rect x="3" y="4" width="14" height="12" rx="1"/><path d="M3 8h14M10 8v8" strokeOpacity=".4"/></> },
{ id:"dwg-section", cat:"Drawing", label:"Section View Drw",
  el:<><rect x="3" y="4" width="14" height="12" rx="1"/><path d="M3 10h14" strokeWidth="2"/><path d="M6 4v12M14 4v12" strokeOpacity=".3" strokeDasharray="2 1.5"/></> },
{ id:"dwg-detail", cat:"Drawing", label:"Detail View",
  el:<><rect x="3" y="4" width="14" height="12" rx="1"/><circle cx="7" cy="8" r="2.5" strokeDasharray="2 1.5"/><circle cx="14" cy="12" r="3.5" fill="currentColor" fillOpacity=".08"/><circle cx="14" cy="12" r="3.5"/></> },
{ id:"dwg-auxiliary", cat:"Drawing", label:"Auxiliary View",
  el:<><rect x="3" y="6" width="14" height="10" rx="1"/><path d="M7 6V4l6 0v2" strokeOpacity=".6"/></> },
{ id:"dim-linear", cat:"Drawing", label:"Linear Dim",
  el:<><path d="M5 14h10"/><path d="M5 11v6M15 11v6"/><path d="M7 14l-2 0M13 14l2 0" strokeOpacity=".5"/></> },
{ id:"dim-angular", cat:"Drawing", label:"Angular Dim",
  el:<><path d="M4 16L10 4l6 12"/><path d="M8 12a4 4 0 0 0 4 0"/></> },
{ id:"dim-radial", cat:"Drawing", label:"Radial Dim",
  el:<><circle cx="10" cy="10" r="6.5"/><path d="M10 10l5-4"/></> },
{ id:"dim-diameter", cat:"Drawing", label:"Diameter Dim",
  el:<><circle cx="10" cy="10" r="6.5"/><path d="M5 14.5l10-9M2 10h4M14 10h4" strokeWidth="1"/></> },
{ id:"balloon", cat:"Drawing", label:"Balloon",
  el:<><circle cx="10" cy="8" r="5"/><path d="M7.5 12.5l-3 5"/></> },
{ id:"leader", cat:"Drawing", label:"Leader",
  el:<><path d="M4 16l6-8"/><rect x="10" y="3" width="7" height="5" rx="1"/></> },
{ id:"table", cat:"Drawing", label:"Table",
  el:<><rect x="3" y="4" width="14" height="12" rx="1"/><path d="M3 8h14M3 12h14M8 4v12M13 4v12" strokeOpacity=".6"/></> },
{ id:"title-block", cat:"Drawing", label:"Title Block",
  el:<><rect x="2.5" y="3" width="15" height="14" rx="1"/><path d="M2.5 12h15"/><path d="M10 12v5"/><path d="M5 14.5h4M5 16.5h4M11 14.5h6" strokeOpacity=".6"/></> },

// ── CAM (14) ─────────────────────────────────────────────────────────────────
{ id:"toolpath", cat:"CAM", label:"Toolpath",
  el:<><path d="M3 13h14v3.5H3z" fill="currentColor" fillOpacity=".15" strokeWidth="1" strokeLinejoin="round"/><path d="M5.5 11.5h9v1.5h-9z" fill={LIME} fillOpacity=".12" stroke={LIME} strokeWidth=".75"/><rect x="8.5" y="3" width="3" height="7" rx="1" fill="currentColor" fillOpacity=".3" strokeWidth="1.2"/><path d="M8.5 9.5l-1 2h5l-1-2z" fill={AMBER} fillOpacity=".5" stroke={AMBER} strokeWidth=".8" strokeLinejoin="round"/><path d="M3.5 5h12v2H3.5" fill="none" stroke={LIME} strokeWidth="1.2" strokeDasharray="1.5 1" strokeLinejoin="round"/></> },
{ id:"tool-mill", cat:"CAM", label:"End Mill",
  el:<><rect x="8.5" y="2" width="3" height="10" rx="1" fill="currentColor" fillOpacity=".3"/><rect x="8.5" y="2" width="3" height="10" rx="1"/><path d="M8.5 12h3M8.5 10l-2 6h7l-2-6"/></> },
{ id:"tool-drill", cat:"CAM", label:"Drill",
  el:<><rect x="8.5" y="2" width="3" height="8" rx="1" fill="currentColor" fillOpacity=".3"/><rect x="8.5" y="2" width="3" height="8" rx="1"/><path d="M8.5 10l-2 6h7l-2-6M10 16v2"/></> },
{ id:"tool-turn", cat:"CAM", label:"Turning Insert",
  el:<><path d="M4 5l9 9-3 3-9-9z" fill="currentColor" fillOpacity=".2"/><path d="M4 5l9 9-3 3-9-9z"/><path d="M13 14l3 3"/></> },
{ id:"stock", cat:"CAM", label:"Stock",
  el:<><path d="M10 3L17.5 7v7L10 18 2.5 14V7z" strokeDasharray="3 2" strokeOpacity=".6"/><rect x="5" y="7" width="10" height="8" rx=".5" fill="currentColor" fillOpacity=".08"/></> },
{ id:"op-pocket", cat:"CAM", label:"Pocket",
  el:<><rect x="4" y="4" width="12" height="12" rx="1.5"/><rect x="7" y="7" width="6" height="6" rx=".5" fill="currentColor" fillOpacity=".15"/></> },
{ id:"op-profile", cat:"CAM", label:"Profile",
  el:<><rect x="4" y="4" width="12" height="12" rx="1.5" strokeOpacity=".3"/><path d="M4 4h12v12H4z" strokeDasharray="0 3 3 0" strokeWidth="2.5"/></> },
{ id:"op-drill", cat:"CAM", label:"Drilling",
  el:<><circle cx="10" cy="10" r="3"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none" fillOpacity=".5"/><path d="M10 4v3M10 13v3M4 10h3M13 10h3" strokeOpacity=".4"/></> },
{ id:"simulate-cam", cat:"CAM", label:"Simulate",
  el:<><path d="M10 2.5L17.5 7v7L10 18.5 2.5 14V7z" strokeOpacity=".3"/><path d="M8.5 7.5l6 2.5-6 2.5V7.5z" fill="currentColor" fillOpacity=".15"/><path d="M8.5 7.5l6 2.5-6 2.5V7.5z"/></> },
{ id:"verify-tp", cat:"CAM", label:"Verify",
  el:<><path d="M10 2.5L17.5 7v7L10 18.5 2.5 14V7z" strokeOpacity=".3"/><path d="M5 10.5l3.5 3.5 7-7"/></> },
{ id:"gcode", cat:"CAM", label:"G-Code",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5"/><path d="M6 7.5h3M6 10h8M6 12.5h5"/><path d="M12 7h3v2h-3"/></> },
{ id:"post-process", cat:"CAM", label:"Post Process",
  el:<><rect x="3" y="4" width="10" height="12" rx="1.5"/><path d="M13 8l4 2-4 2"/></> },
{ id:"machine-setup", cat:"CAM", label:"Machine Setup",
  el:<><rect x="3" y="7" width="14" height="10" rx="1"/><path d="M6 7V5a4 4 0 0 1 8 0v2"/><circle cx="10" cy="12.5" r="2.5"/></> },
{ id:"nc-output", cat:"CAM", label:"NC Output",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5"/><path d="M6.5 7.5l3 5 3-5"/><path d="M6.5 12.5h6"/></> },

// ── FEA (18) ─────────────────────────────────────────────────────────────────
{ id:"mesh", cat:"FEA", label:"Mesh",
  el:<><path d="M3 10l7-7 7 7-7 7z" fill="currentColor" fillOpacity=".08"/><path d="M3 10l7-7 7 7-7 7z"/><path d="M3 10l3.5 3.5M10 3l3.5 3.5M13.5 6.5l3.5 3.5M6.5 13.5l3.5-3.5M13.5 13.5l-3.5-3.5M10 3l-3.5 3.5" strokeOpacity=".5"/></> },
{ id:"mesh-refine", cat:"FEA", label:"Refine Mesh",
  el:<><path d="M3 10l7-7 7 7-7 7z" strokeOpacity=".4"/><path d="M10 3l3.5 3.5-3.5 3.5-3.5-3.5z" fill="currentColor" fillOpacity=".15"/><path d="M10 3l3.5 3.5-3.5 3.5-3.5-3.5z"/><circle cx="10" cy="10" r="3.5" strokeDasharray="1.5 1" strokeOpacity=".6"/></> },
{ id:"bc-fixed", cat:"FEA", label:"Fixed Support",
  el:<><path d="M3.5 14.5h13" strokeWidth="1.2"/><path d="M5 14.5L3 16.5M8 14.5L6 16.5M11 14.5L9 16.5M14 14.5L12 16.5M16.5 14.5L14.5 16.5" strokeOpacity=".5" strokeWidth=".75"/><rect x="5" y="12" width="10" height="2.5" rx=".5" fill="currentColor" fillOpacity=".2" strokeWidth="1"/><path d="M7 5.5h6v6.5H7z" fill="currentColor" fillOpacity=".18" strokeWidth="1.2" strokeLinejoin="round"/><path d="M7 12l-1.2 2.5h2.4z" fill={GREEN} fillOpacity=".7" stroke="none"/><path d="M10 12l-1.2 2.5h2.4z" fill={GREEN} fillOpacity=".7" stroke="none"/><path d="M13 12l-1.2 2.5h2.4z" fill={GREEN} fillOpacity=".7" stroke="none"/></> },
{ id:"bc-force", cat:"FEA", label:"Force",
  el:<><path d="M10 3v12"/><path d="M7 12l3 3 3-3"/><path d="M6 6h8" strokeOpacity=".4"/></> },
{ id:"bc-pressure", cat:"FEA", label:"Pressure",
  el:<><rect x="4" y="13" width="12" height="3" rx="1"/><path d="M6 13V9M10 13V7M14 13V9"/><path d="M5 9l1 1M9 7l1 1M13 9l1 1" strokeOpacity=".5"/></> },
{ id:"bc-displacement", cat:"FEA", label:"Displacement",
  el:<><path d="M4 14h4M4 10h4M4 6h4"/><path d="M8 10h8M8 10v-4M8 10v4" strokeOpacity=".5"/><path d="M14 10l2 2M14 10l2-2" strokeOpacity=".7"/></> },
{ id:"bc-temp", cat:"FEA", label:"Temperature BC",
  el:<><path d="M10 4v8"/><circle cx="10" cy="14" r="3"/><path d="M12.5 4h2M12.5 7h2M12.5 10h2"/></> },
{ id:"result-stress", cat:"FEA", label:"Stress",
  el:<><path d="M3 15 6.5 5l2.5 4 2.5-4L17 15H3z" fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth=".75" strokeDasharray="2 1.5"/><path d="M3 15 5 10.5l1.5 4.5z" fill="#2563eb" fillOpacity=".7" stroke="none"/><path d="M5 10.5 6.5 5l1.5 5-1 4.5z" fill="#0891b2" fillOpacity=".7" stroke="none"/><path d="M6.5 5l2.5 4 .5 6H6.5l1-5z" fill="#16a34a" fillOpacity=".7" stroke="none"/><path d="M9 9l2.5-4L13 10.5l-3.5 4.5z" fill="#d97706" fillOpacity=".7" stroke="none"/><path d="M11.5 5l2 5.5 3 4.5H13l-2-4.5z" fill="#ea580c" fillOpacity=".7" stroke="none"/><path d="M13.5 10.5L17 15h-3.5z" fill="#dc2626" fillOpacity=".7" stroke="none"/><path d="M3 15 6.5 5l2.5 4 2.5-4L17 15H3z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></> },
{ id:"result-disp", cat:"FEA", label:"Displacement",
  el:<><path d="M3 10h14" strokeOpacity=".3"/><path d="M3 10c4-3 7-4 7-4l7 4M3 10c4 3 7 4 7 4l7-4" strokeOpacity=".4"/><path d="M10 6l4 4-4 4" strokeOpacity=".6"/></> },
{ id:"result-temp", cat:"FEA", label:"Thermal",
  el:<><rect x="4" y="3" width="12" height="10" rx="1.5"/><path d="M7 3v10M10 3v10M13 3v10" strokeOpacity=".4"/><path d="M4 6h3M4 9h3M10 6h3M10 9h3" strokeOpacity=".4"/></> },
{ id:"deformed", cat:"FEA", label:"Deformed Shape",
  el:<><path d="M3 10h14" strokeOpacity=".3" strokeDasharray="2 1.5"/><path d="M3 10c2-3 5-5 7-4s4 5 7 4" strokeOpacity=".7"/></> },
{ id:"contour-plot", cat:"FEA", label:"Contour Plot",
  el:<><ellipse cx="10" cy="10" rx="7.5" ry="6"/><ellipse cx="10" cy="10" rx="5" ry="4" strokeOpacity=".7"/><ellipse cx="10" cy="10" rx="2.5" ry="2" strokeOpacity=".5"/></> },
{ id:"modal", cat:"FEA", label:"Modal Analysis",
  el:<><path d="M3 10c2-4 3 4 4 0s2-4 3 0 2 4 3 0 2-4 3 0"/><path d="M3 14c2-2 3 2 4 0s2-2 3 0 2 2 3 0 2-2 3 0" strokeOpacity=".4"/></> },
{ id:"safety-factor", cat:"FEA", label:"Safety Factor",
  el:<><path d="M10 3l6 2.5v5.5c0 3.5-3 5.5-6 7-3-1.5-6-3.5-6-7V5.5z"/><path d="M7 10l2 2 4-4"/></> },
{ id:"freq-response", cat:"FEA", label:"Freq Response",
  el:<><path d="M3 14 5 10l2 8 2-10 2 6 2-10 2 8 2-4"/></> },
{ id:"buckling", cat:"FEA", label:"Buckling",
  el:<><path d="M10 3v6c-1 2-3 3-3 5v3M10 3v6c1 2 3 3 3 5v3"/><path d="M7 17h6"/></> },
{ id:"fatigue", cat:"FEA", label:"Fatigue",
  el:<><path d="M3 10l3-4 2 6 2-6 2 6 2-6 3 4"/></> },
{ id:"mesh-quality", cat:"FEA", label:"Mesh Quality",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M7.5 7.5l5 5M12.5 7.5l-5 5" strokeOpacity=".3"/><circle cx="10" cy="10" r="3" fill="currentColor" fillOpacity=".12"/><path d="M7.5 10l1.5 2 3.5-4" stroke={GREEN} strokeWidth="1.5"/></> },

// ── Ship (30) ────────────────────────────────────────────────────────────────
{ id:"hull", cat:"Ship", label:"Hull Form",
  el:<><path d="M3 12c0 0 3-4 7-4s7 4 7 4"/><path d="M4 12l6 4 6-4"/><path d="M4 12l-1 2h14l-1-2"/></> },
{ id:"lines-plan", cat:"Ship", label:"Lines Plan",
  el:<><ellipse cx="10" cy="10" rx="7.5" ry="5"/><ellipse cx="10" cy="10" rx="5" ry="3.5" strokeOpacity=".7"/><ellipse cx="10" cy="10" rx="2.5" ry="2" strokeOpacity=".5"/><path d="M2.5 10h15M10 5v10" strokeOpacity=".3"/></> },
{ id:"ship-block", cat:"Ship", label:"Ship Block",
  el:<><path d="M10 2L18 6v.5L10 10.5 2 6V5.5z" fill="currentColor" fillOpacity=".25" strokeWidth="1.2" strokeLinejoin="round"/><path d="M10 10.5v7.5l8-4V6.5z" fill="currentColor" fillOpacity=".12" strokeWidth="1.2" strokeLinejoin="round"/><path d="M2 6.5v7.5l8 4v-7.5z" fill="currentColor" fillOpacity=".06" strokeWidth="1.2" strokeLinejoin="round"/><path d="M6 8l4-2 4 2M10 4v6.5" stroke="currentColor" strokeOpacity=".22" strokeWidth=".7" fill="none"/><rect x="7.5" y="7" width="5" height="2.5" rx=".5" fill={ACCENT} fillOpacity=".2" stroke={ACCENT} strokeWidth=".75"/><path d="M9 8.3h2" stroke={ACCENT} strokeWidth=".8" strokeLinecap="round"/></> },
{ id:"block-asm", cat:"Ship", label:"Block Assembly",
  el:<><path d="M10 2L17.5 6.5 10 10.5 2.5 6.5z" strokeOpacity=".4"/><path d="M6 5.5L14 9.5v4L6 17.5" strokeOpacity=".7"/></> },
{ id:"block-erection", cat:"Ship", label:"Block Erection",
  el:<><path d="M10 14 2 17h16z" strokeOpacity=".6"/><rect x="7" y="10" width="6" height="4" rx=".5"/><path d="M10 3v7M8 5l2-2 2 2"/></> },
{ id:"grand-asm", cat:"Ship", label:"Grand Assembly",
  el:<><path d="M2 12L10 6l8 6v4H2z"/><path d="M5 12l5-3.5 5 3.5"/><path d="M5 12v4M15 12v4"/></> },
{ id:"plate-ship", cat:"Ship", label:"Plate",
  el:<><path d="M2.5 7.5L17.5 7.5l1.5 2.5-1.5 2.5H2.5L1 10z" fill="currentColor" fillOpacity=".22" strokeWidth="1.2" strokeLinejoin="round"/><path d="M6 8.5l-.5 3M10 8.5l-.5 3M14 8.5l-.5 3" stroke="currentColor" strokeOpacity=".12" strokeWidth=".6"/><rect x="7" y="8.5" width="6" height="3" rx=".5" fill="none" stroke={ACCENT} strokeOpacity=".4" strokeWidth=".7"/></> },
{ id:"stiffener-l", cat:"Ship", label:"Stiffener (L)",
  el:<><path d="M5 16V4"/><path d="M5 16h8"/><path d="M5 4h4"/></> },
{ id:"stiffener-t", cat:"Ship", label:"Stiffener (T)",
  el:<><path d="M10 16V6"/><path d="M4 6h12"/></> },
{ id:"bracket-ship", cat:"Ship", label:"Bracket",
  el:<><path d="M5 16V6h10"/><path d="M5 16l6-10"/></> },
{ id:"bulkhead", cat:"Ship", label:"Bulkhead",
  el:<><rect x="4" y="3" width="12" height="14" rx="1" fill="currentColor" fillOpacity=".1"/><rect x="4" y="3" width="12" height="14" rx="1"/><path d="M4 10h12M10 3v14"/><path d="M7 6.5h2M7 13.5h2M11 6.5h4M11 13.5h4" strokeOpacity=".5"/></> },
{ id:"floor-plate", cat:"Ship", label:"Floor Plate",
  el:<><path d="M3 13h14"/><path d="M5 13V7h10v6"/><path d="M8 7v6M12 7v6" strokeOpacity=".5"/></> },
{ id:"seam-weld", cat:"Ship", label:"Seam Weld",
  el:<><path d="M3 9.5h7V13.5H3z" fill="currentColor" fillOpacity=".15" strokeWidth="1.2"/><path d="M10 9.5h7V13.5H10z" fill="currentColor" fillOpacity=".15" strokeWidth="1.2"/><path d="M10 9.5c-1 0-1.5-1.5-1.5-3s.5-3 1.5-3 1.5 1.5 1.5 3-.5 3-1.5 3" fill={AMBER} fillOpacity=".3" stroke={AMBER} strokeWidth="1.4"/><path d="M10 13.5c-1 0-1.5 1.5-1.5 3s.5 3 1.5 3 1.5-1.5 1.5-3-.5-3-1.5-3" fill={AMBER} fillOpacity=".18" stroke={AMBER} strokeWidth="1" strokeOpacity=".6"/></> },
{ id:"butt-weld", cat:"Ship", label:"Butt Weld",
  el:<><path d="M10 4v12"/><path d="M7 4l3 6-3 5M13 4l-3 6 3 5" strokeOpacity=".6"/></> },
{ id:"fillet-weld", cat:"Ship", label:"Fillet Weld",
  el:<><path d="M5 16V6h10"/><path d="M5 16l5-10" strokeWidth="2.5"/><path d="M5 11a4 4 0 0 0 4-4" strokeOpacity=".5"/></> },
{ id:"pipe-ship", cat:"Ship", label:"Pipe",
  el:<><ellipse cx="10" cy="10" rx="4" ry="7"/><ellipse cx="10" cy="10" rx="2.5" ry="5" strokeOpacity=".5"/><path d="M6 10h-3M14 10h3"/></> },
{ id:"hvac-ship", cat:"Ship", label:"HVAC Duct",
  el:<><rect x="4" y="6" width="12" height="8" rx="1" fill="currentColor" fillOpacity=".1"/><rect x="4" y="6" width="12" height="8" rx="1"/><rect x="6" y="8" width="8" height="4" rx=".5" strokeOpacity=".5"/><path d="M4 10h-2M16 10h2"/></> },
{ id:"cable-tray", cat:"Ship", label:"Cable Tray",
  el:<><path d="M3 8h14v6H3z" fill="currentColor" fillOpacity=".1"/><path d="M3 8h14v6H3z"/><path d="M6 8v6M10 8v6M14 8v6" strokeOpacity=".5"/></> },
{ id:"zone-ship", cat:"Ship", label:"Zone",
  el:<><rect x="3.5" y="3.5" width="13" height="13" rx="2" strokeDasharray="3 2"/><path d="M7 7h6v6H7z" fill="currentColor" fillOpacity=".15"/></> },
{ id:"yard-map", cat:"Ship", label:"Yard Map",
  el:<><rect x="2.5" y="4" width="15" height="12" rx="1"/><rect x="5" y="7" width="4" height="3" rx=".5" fill="currentColor" fillOpacity=".2"/><rect x="11" y="7" width="4" height="3" rx=".5" fill="currentColor" fillOpacity=".15"/><path d="M5 12h10M2.5 10h15" strokeOpacity=".3"/></> },
{ id:"crane-ship", cat:"Ship", label:"Crane",
  el:<><path d="M8 17V5l8-2"/><path d="M8 5h8"/><path d="M16 3v2"/><path d="M12 5v4M12 9l-4 4"/><circle cx="8" cy="15" r="2"/></> },
{ id:"weight-cog", cat:"Ship", label:"Weight/COG",
  el:<><path d="M10 3v10"/><path d="M7 3h6"/><ellipse cx="10" cy="15" rx="5" ry="2.5"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"nesting", cat:"Ship", label:"Nesting",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5"/><rect x="5" y="5" width="5" height="3" rx=".5" fill="currentColor" fillOpacity=".2"/><rect x="11" y="5" width="3" height="5" rx=".5" fill="currentColor" fillOpacity=".2"/><rect x="5" y="9" width="3" height="5" rx=".5" fill="currentColor" fillOpacity=".2"/><rect x="9" y="11" width="5" height="3" rx=".5" fill="currentColor" fillOpacity=".2"/></> },
{ id:"marking", cat:"Ship", label:"Marking",
  el:<><rect x="3" y="6" width="14" height="10" rx="1"/><path d="M6 10h8M6 13h5"/><path d="M15 3l2 3"/></> },
{ id:"cutting", cat:"Ship", label:"Cutting",
  el:<><path d="M4 16l12-12"/><circle cx="5.5" cy="14.5" r="2.5"/><circle cx="14.5" cy="5.5" r="2.5"/></> },
{ id:"bending", cat:"Ship", label:"Bending",
  el:<><path d="M4 14h6c0 0 2-1 4-4"/><path d="M4 14V8M14 10V6"/></> },
{ id:"progress-4d", cat:"Ship", label:"4D Progress",
  el:<><rect x="3" y="4" width="14" height="3" rx="1"/><rect x="3" y="4" width="9" height="3" rx="1" fill="currentColor" fillOpacity=".3" stroke="none"/><rect x="3" y="9" width="14" height="3" rx="1"/><rect x="3" y="9" width="6" height="3" rx="1" fill="currentColor" fillOpacity=".2" stroke="none"/><rect x="3" y="14" width="14" height="3" rx="1"/><rect x="3" y="14" width="11" height="3" rx="1" fill="currentColor" fillOpacity=".15" stroke="none"/></> },
{ id:"gantt", cat:"Ship", label:"Gantt Chart",
  el:<><path d="M4 5h12M4 9h12M4 13h12M4 17h12" strokeOpacity=".2"/><rect x="4" y="4" width="7" height="2" rx=".5" fill="currentColor" fillOpacity=".5" stroke="none"/><rect x="6" y="8" width="9" height="2" rx=".5" fill="currentColor" fillOpacity=".4" stroke="none"/><rect x="4" y="12" width="5" height="2" rx=".5" fill="currentColor" fillOpacity=".3" stroke="none"/><rect x="9" y="16" width="7" height="2" rx=".5" fill="currentColor" fillOpacity=".5" stroke="none"/></> },
{ id:"wbs", cat:"Ship", label:"WBS",
  el:<><rect x="7.5" y="2" width="5" height="3" rx=".8"/><rect x="2" y="9" width="5" height="3" rx=".8"/><rect x="7.5" y="9" width="5" height="3" rx=".8"/><rect x="13" y="9" width="5" height="3" rx=".8"/><rect x="2" y="15.5" width="5" height="3" rx=".8"/><path d="M10 5v2M10 7l-7.5 2M10 7l7.5 2M4.5 12v1.5"/></> },

// ── Production (12) ──────────────────────────────────────────────────────────
{ id:"work-order", cat:"Production", label:"Work Order",
  el:<><path d="M5 5h6.5l3.5 3.5V15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M11.5 5v3.5H15"/><path d="M7 10h6M7 12.5h4"/></> },
{ id:"inspection", cat:"Production", label:"Inspection",
  el:<><circle cx="10" cy="9" r="5"/><path d="M6 9l2.5 2.5 4-4"/><path d="M10 14v3M7 17h6"/></> },
{ id:"weld-plan", cat:"Production", label:"Weld Plan",
  el:<><path d="M4 16l12-12M4 4l12 12" strokeOpacity=".2"/><path d="M4 10h12"/><path d="M8 7l4 6M12 7l-4 6" strokeOpacity=".6"/></> },
{ id:"weld-seq", cat:"Production", label:"Weld Sequence",
  el:<><circle cx="5" cy="5" r="2.5"/><circle cx="15" cy="5" r="2.5"/><circle cx="5" cy="15" r="2.5"/><circle cx="15" cy="15" r="2.5"/><path d="M7.5 5h5M5 7.5v5M7.5 15h5M15 7.5v5"/></> },
{ id:"ndt", cat:"Production", label:"NDT",
  el:<><path d="M10 3a7 7 0 0 1 7 7"/><path d="M10 3a7 7 0 0 0-7 7"/><path d="M3 10a7 7 0 0 0 14 0" strokeDasharray="2 1.5"/><path d="M10 10l-4-4"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"quality-check", cat:"Production", label:"Quality Check",
  el:<><path d="M10 2.5l5.5 2.5v5.5c0 3-2.5 5.5-5.5 7-3-1.5-5.5-4-5.5-7V5z"/><path d="M7 10l2 2 4-4"/></> },
{ id:"ncr", cat:"Production", label:"NCR",
  el:<><rect x="3" y="3" width="14" height="14" rx="1.5"/><path d="M7 7l6 6M13 7l-6 6"/></> },
{ id:"heat-treat", cat:"Production", label:"Heat Treatment",
  el:<><path d="M10 3v5"/><path d="M7 5c0 3 6 3 6 6s-6 3-6 6"/><path d="M13 5c0 3-6 3-6 6s6 3 6 6" strokeOpacity=".4"/><path d="M7 17h6"/></> },
{ id:"material", cat:"Production", label:"Material",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z"/><path d="M2 7v5l8 4.5 8-4.5V7"/></> },
{ id:"bending-op", cat:"Production", label:"Bending Op",
  el:<><path d="M4 14h6c0 0 2-1 4-4"/><path d="M4 14V8"/><path d="M4 9l-1.5 1.5M4 12l-1.5-1.5"/></> },
{ id:"assem-jig", cat:"Production", label:"Assembly Jig",
  el:<><rect x="3" y="13" width="14" height="4" rx="1"/><path d="M6 13V8h8v5"/><path d="M9 8V5h2v3"/></> },
{ id:"logistics", cat:"Production", label:"Logistics",
  el:<><rect x="2.5" y="9" width="11" height="8" rx="1"/><path d="M13.5 12h3l1 4h-4"/><circle cx="6.5" cy="17" r="1.5" fill="currentColor" stroke="none"/><circle cx="14.5" cy="17" r="1.5" fill="currentColor" stroke="none"/><path d="M6.5 9V6l4-3h3v6"/></> },

// ── Layer (10) ───────────────────────────────────────────────────────────────
{ id:"layers", cat:"Layer", label:"Layers",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z"/><path d="M2 11l8 4.5 8-4.5"/><path d="M2 14l8 4.5 8-4.5"/></> },
{ id:"layer-visible", cat:"Layer", label:"Layer Visible",
  el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z"/><circle cx="10" cy="10" r="2.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
{ id:"layer-lock", cat:"Layer", label:"Layer Lock",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z" strokeOpacity=".4"/><rect x="6.5" y="11" width="7" height="6.5" rx="1.5"/><path d="M8 11V9a2 2 0 0 1 4 0v2"/></> },
{ id:"layer-new", cat:"Layer", label:"New Layer",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z" strokeOpacity=".4"/><path d="M2 11l8 4.5 8-4.5" strokeOpacity=".4"/><path d="M10 13v4M8 15h4"/></> },
{ id:"layer-delete", cat:"Layer", label:"Delete Layer",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z" strokeOpacity=".4"/><path d="M2 11l8 4.5 8-4.5" strokeOpacity=".4"/><path d="M8 14l4 3M12 14l-4 3"/></> },
{ id:"group", cat:"Layer", label:"Group",
  el:<><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/><path d="M9 6h2M6 9v2M14 9v2M11 6h2" strokeOpacity=".4"/></> },
{ id:"ungroup", cat:"Layer", label:"Ungroup",
  el:<><rect x="3" y="3" width="6" height="6" rx="1" strokeOpacity=".5"/><rect x="11" y="3" width="6" height="6" rx="1" strokeOpacity=".5"/><rect x="3" y="11" width="6" height="6" rx="1" strokeOpacity=".5"/><rect x="11" y="11" width="6" height="6" rx="1" strokeOpacity=".5"/><path d="M8 8l4 4M12 8l-4 4"/></> },
{ id:"isolate-layer", cat:"Layer", label:"Isolate Layer",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z"/><path d="M2 7v7l8 4.5 8-4.5V7" strokeOpacity=".3"/></> },
{ id:"layer-color", cat:"Layer", label:"Layer Color",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z" strokeOpacity=".5"/><circle cx="10" cy="15" r="4.5"/><circle cx="10" cy="15" r="2" fill="currentColor" stroke="none" fillOpacity=".4"/></> },
{ id:"properties", cat:"Layer", label:"Properties",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M10 7v3l2 2" strokeOpacity=".7"/><circle cx="10" cy="10" r="1.2" fill="currentColor" stroke="none"/></> },

// ── File (14) ────────────────────────────────────────────────────────────────
{ id:"file-new", cat:"File", label:"New",
  el:<><path d="M5 5h6.5l3.5 3.5V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M11.5 5v3.5H15"/><path d="M8 12h4M10 10v4"/></> },
{ id:"file-open", cat:"File", label:"Open",
  el:<><path d="M4 16V8l2-2h4l2 2h4v8H4z"/><path d="M4 8h12"/></> },
{ id:"file-save", cat:"File", label:"Save",
  el:<><path d="M5 4h9l2 2v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M8 4v5h5V4M12 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/></> },
{ id:"file-save-as", cat:"File", label:"Save As",
  el:<><path d="M5 4h9l2 2v7"/><path d="M8 4v5h5V4"/><path d="M10 14v4M8 16l2 2 2-2"/></> },
{ id:"file-import", cat:"File", label:"Import",
  el:<><path d="M4 14v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2"/><path d="M10 3v10M7 10l3 3 3-3"/></> },
{ id:"file-export", cat:"File", label:"Export",
  el:<><path d="M4 14v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2"/><path d="M10 11V3M7 6l3-3 3 3"/></> },
{ id:"file-close", cat:"File", label:"Close File",
  el:<><path d="M5 5h6.5l3.5 3.5V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M11.5 5v3.5H15"/><path d="M8 10.5l4 4M12 10.5l-4 4"/></> },
{ id:"print", cat:"File", label:"Print",
  el:<><path d="M5 7V4h10v3"/><rect x="3" y="7" width="14" height="8" rx="1"/><path d="M5 10.5h10M5 12.5h7"/><rect x="5" y="12" width="10" height="5" rx=".5"/></> },
{ id:"screenshot", cat:"File", label:"Screenshot",
  el:<><path d="M3 7.5a1.5 1.5 0 0 1 1.5-1.5h1L7 4h6l1.5 2h1A1.5 1.5 0 0 1 17 7.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15.5z"/><circle cx="10" cy="11" r="3"/><circle cx="10" cy="11" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"publish", cat:"File", label:"Publish",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M10 6v4l3 1.5"/><path d="M4.5 14l11-8"/></> },
{ id:"package", cat:"File", label:"Package",
  el:<><path d="M10 2.5L18 7 10 11.5 2 7z"/><path d="M2 7v7l8 4.5 8-4.5V7"/><path d="M10 11.5v7M6 5.5l4 2 4-2"/></> },
{ id:"template", cat:"File", label:"Template",
  el:<><rect x="4" y="3" width="12" height="14" rx="1.5" strokeDasharray="3 2"/><path d="M7 7h6M7 10h6M7 13h4"/></> },
{ id:"recent", cat:"File", label:"Recent Files",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M10 6.5V10l3 1.5"/></> },
{ id:"cloud-save", cat:"File", label:"Cloud Save",
  el:<><path d="M6 14.5a4 4 0 0 1-.5-8A5 5 0 0 1 15 8a3 3 0 0 1 0 6H6"/><path d="M10 17v-6M8 13l2-2 2 2"/></> },

// ── Edit (10) ────────────────────────────────────────────────────────────────
{ id:"undo", cat:"Edit", label:"Undo",
  el:<><path d="M4 8a6 6 0 1 1 1.12 6.5"/><path d="M4 4v4h4"/></> },
{ id:"redo", cat:"Edit", label:"Redo",
  el:<><path d="M16 8a6 6 0 1 0-1.12 6.5"/><path d="M16 4v4h-4"/></> },
{ id:"cut", cat:"Edit", label:"Cut",
  el:<><circle cx="7" cy="7" r="2.5"/><circle cx="13" cy="7" r="2.5"/><path d="M9.2 8.8l5.3 7.7M10.8 8.8l-5.3 7.7"/></> },
{ id:"copy", cat:"Edit", label:"Copy",
  el:<><rect x="8" y="8" width="9" height="9" rx="1.5"/><path d="M12 8V5.5A1.5 1.5 0 0 0 10.5 4H5A1.5 1.5 0 0 0 3.5 5.5V11A1.5 1.5 0 0 0 5 12.5H7.5"/></> },
{ id:"paste", cat:"Edit", label:"Paste",
  el:<><path d="M7 4h6v2H7z"/><path d="M5 5h10a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M7 10h6M7 13h4"/></> },
{ id:"delete", cat:"Edit", label:"Delete",
  el:<><path d="M3.5 5.5h13M8.5 5.5V4h3v1.5"/><rect x="5" y="5.5" width="10" height="11" rx="1.5"/><path d="M8.5 9v5M11.5 9v5"/></> },
{ id:"transform", cat:"Edit", label:"Transform",
  el:<><rect x="5" y="5" width="10" height="10" rx="1" strokeDasharray="2 1.5"/><circle cx="5" cy="5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="5" r="1.5" fill="currentColor" stroke="none"/><circle cx="5" cy="15" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"find", cat:"Edit", label:"Find/Replace",
  el:<><circle cx="8.5" cy="8.5" r="5"/><path d="m12.5 12.5 4 4"/><path d="M14 16l3 1-1-3" strokeOpacity=".7"/></> },
{ id:"move", cat:"Edit", label:"Move",
  el:<><path d="M10 3v14M3 10h14"/><path d="M8 5l2-2 2 2M8 15l2 2 2-2M5 8l-2 2 2 2M15 8l2 2-2 2"/></> },
{ id:"rotate", cat:"Edit", label:"Rotate",
  el:<><path d="M4.5 5.5A7 7 0 1 0 17.5 10"/><path d="M15 2.5l2.5 3.5-3.5.5"/><path d="M7 10h6M10 7v6" strokeOpacity=".4"/></> },

// ── UI (20) ──────────────────────────────────────────────────────────────────
{ id:"search", cat:"UI", label:"Search",
  el:<><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13.5 13.5 4 4"/></> },
{ id:"settings", cat:"UI", label:"Settings",
  el:<><circle cx="10" cy="10" r="3"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/></> },
{ id:"info", cat:"UI", label:"Info",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M10 9v5"/><circle cx="10" cy="6.5" r=".75" fill="currentColor" stroke="none"/></> },
{ id:"warning", cat:"UI", label:"Warning",
  el:<><path d="M10 3.5 18 17H2L10 3.5z"/><path d="M10 9v4"/><circle cx="10" cy="15" r=".75" fill="currentColor" stroke="none"/></> },
{ id:"check", cat:"UI", label:"Check",
  el:<><path d="M3.5 10.5l4.5 4.5 8.5-9"/></> },
{ id:"close", cat:"UI", label:"Close",
  el:<><path d="M4 4l12 12M16 4 4 16"/></> },
{ id:"plus", cat:"UI", label:"Plus",
  el:<><path d="M10 3v14M3 10h14"/></> },
{ id:"minus", cat:"UI", label:"Minus",
  el:<><path d="M3 10h14"/></> },
{ id:"eye", cat:"UI", label:"Eye",
  el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z"/><circle cx="10" cy="10" r="2.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
{ id:"eye-off", cat:"UI", label:"Eye Off",
  el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z" strokeOpacity=".4"/><path d="M3.5 3.5l13 13"/></> },
{ id:"link", cat:"UI", label:"Link",
  el:<><path d="M8 12.5H6A4.5 4.5 0 0 1 6 3.5h2M12 7.5h2A4.5 4.5 0 0 1 14 16.5h-2M7 10h6"/></> },
{ id:"lock", cat:"UI", label:"Lock",
  el:<><rect x="4.5" y="9" width="11" height="9" rx="1.5"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/><circle cx="10" cy="13.5" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"notification", cat:"UI", label:"Notification",
  el:<><path d="M10 3a5.5 5.5 0 0 1 5.5 5.5c0 2.5.5 4 1.5 5H3c1-1 1.5-2.5 1.5-5A5.5 5.5 0 0 1 10 3z"/><path d="M8.5 13.5a1.5 1.5 0 0 0 3 0"/></> },
{ id:"help", cat:"UI", label:"Help",
  el:<><circle cx="10" cy="10" r="7.5"/><path d="M7.5 8a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 4"/><circle cx="10" cy="15.5" r=".75" fill="currentColor" stroke="none"/></> },
{ id:"more", cat:"UI", label:"More",
  el:<><circle cx="5" cy="10" r="1.5" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },
{ id:"grid-ui", cat:"UI", label:"Grid",
  el:<><rect x="3" y="3" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="3" width="5.5" height="5.5" rx="1"/><rect x="3" y="11.5" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1"/></> },
{ id:"list-ui", cat:"UI", label:"List",
  el:<><path d="M8 5h9M8 10h9M8 15h9"/><circle cx="4" cy="5" r="1.2" fill="currentColor" stroke="none"/><circle cx="4" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="4" cy="15" r="1.2" fill="currentColor" stroke="none"/></> },
{ id:"filter-ui", cat:"UI", label:"Filter",
  el:<><path d="M3 4.5h14l-5 7v5.5l-4-2V11.5L3 4.5z"/></> },
{ id:"expand-ui", cat:"UI", label:"Expand",
  el:<><path d="M3.5 7.5V3.5H7M13 3.5h3.5V7.5M16.5 12.5v4H13M7 16.5H3.5V12.5"/></> },
{ id:"upload", cat:"UI", label:"Upload",
  el:<><path d="M10 3v10M7 6l3-3 3 3"/><path d="M4 14v1.5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5V14"/></> },
];

// ─── Icon Button ─────────────────────────────────────────────────────────────
function IconBtn({ icon, size = 44, active = false, onClick }: {
  icon: Icon; size?: number; active?: boolean; onClick?: () => void;
}) {
  const [hov, setHov] = useState(false);
  const acc = CAT_COLOR[icon.cat];
  return (
    <button onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={onClick} title={icon.label}
      style={{
        width: size, height: size, display: "grid", placeItems: "center", border: "none",
        borderRadius: 9, cursor: "pointer", transition: "all 110ms cubic-bezier(.2,.8,.2,1)", outline: "none",
        background: active ? `linear-gradient(145deg,${acc}28,${acc}12)` : hov ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.035)",
        boxShadow: active ? `0 0 0 1.5px ${acc}60,0 4px 12px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.12)` : hov ? `0 0 0 1px ${acc}35,0 2px 6px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.07)` : `0 1px 2px rgba(0,0,0,.15),inset 0 1px 0 rgba(255,255,255,.05)`,
        color: active ? acc : hov ? "#c8d5e0" : "#8a9db0",
      }}>
      <svg width={20} height={20} viewBox="0 0 20 20" fill="none" stroke="currentColor"
        strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
        style={{ display:"block", shapeRendering:"geometricPrecision", overflow:"visible" }}>
        {icon.el}
      </svg>
    </button>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
function IconsView() {
  const [search, setSearch]       = useState("");
  const [filterCat, setFilterCat] = useState<Cat|"All">("All");
  const [activeId, setActiveId]   = useState<string|null>(null);
  const [hovId, setHovId]         = useState<string|null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    let list = filterCat === "All" ? ICONS : ICONS.filter(i => i.cat === filterCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(i => i.label.toLowerCase().includes(q) || i.id.includes(q) || i.cat.toLowerCase().includes(q));
    }
    return list;
  }, [search, filterCat]);

  const cats = Object.keys(CAT_COLOR) as Cat[];

  const grouped = useMemo(() => {
    const m = new Map<Cat, Icon[]>();
    cats.forEach(c => { const ic = filtered.filter(i => i.cat === c); if (ic.length) m.set(c, ic); });
    return m;
  }, [filtered]);

  const selected = ICONS.find(i => i.id === activeId);

  return (
    <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", height:"100%", background:"#0d1117", color:"#e6e9ed", fontFamily:"'Inter',system-ui,sans-serif", fontSize:13 }}>

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <aside style={{ position:"sticky", top:0, height:"100%", overflowY:"auto", borderRight:"1px solid rgba(255,255,255,.07)", background:"#161b22", display:"flex", flexDirection:"column" }}>
        {/* Brand */}
        <div style={{ padding:"18px 16px 14px", borderBottom:"1px solid rgba(255,255,255,.07)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:12 }}>
            <div style={{ width:28, height:28, borderRadius:7, background:"linear-gradient(135deg,#2bacc4,#0a7591)", display:"grid", placeItems:"center", boxShadow:"0 0 0 1px rgba(95,200,218,.3),0 2px 8px rgba(8,145,178,.2)" }}>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 2.5L17.5 6.5 10 10.5 2.5 6.5z"/><path d="M2.5 6.5v7L10 17.5v-7"/><path d="M17.5 6.5v7L10 13.5"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize:13, fontWeight:700, letterSpacing:"-.02em" }}>Icon Pool</div>
              <div style={{ fontSize:9, color:"#3c4651", fontFamily:"monospace", marginTop:1 }}>CAD / CAM / CAE / Ship · {ICONS.length}개</div>
            </div>
          </div>
          {/* Search */}
          <div style={{ position:"relative" }}>
            <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="#515d6b" strokeWidth="1.5" strokeLinecap="round" style={{ position:"absolute", left:8, top:"50%", transform:"translateY(-50%)" }}>
              <circle cx="8.5" cy="8.5" r="5.5"/><path d="m13.5 13.5 4 4"/>
            </svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${ICONS.length} icons…`}
              style={{ width:"100%", padding:"6px 10px 6px 26px", borderRadius:6, border:"1px solid rgba(255,255,255,.1)", background:"#0f1318", color:"#e6e9ed", fontSize:12, fontFamily:"inherit", outline:"none", boxSizing:"border-box" }}/>
          </div>
        </div>

        {/* Category nav */}
        <nav style={{ padding:"10px 10px", flex:1 }}>
          <button onClick={() => setFilterCat("All")}
            style={{ display:"flex", justifyContent:"space-between", width:"100%", border:"none", fontFamily:"inherit", fontSize:12, fontWeight:600, padding:"5px 8px", borderRadius:4, cursor:"pointer", marginBottom:3, background: filterCat==="All" ? "rgba(255,255,255,.08)" : "transparent", color: filterCat==="All" ? "#e6e9ed" : "#6b7888", transition:"all .1s" }}>
            <span>All Categories</span>
            <span style={{ fontFamily:"monospace", fontSize:10, opacity:.5 }}>{ICONS.length}</span>
          </button>
          {cats.map(c => {
            const count = ICONS.filter(i => i.cat === c).length;
            const acc = CAT_COLOR[c];
            const on = filterCat === c;
            return (
              <button key={c} onClick={() => setFilterCat(on ? "All" : c)}
                style={{ display:"flex", alignItems:"center", gap:7, justifyContent:"space-between", width:"100%", border:"none", fontFamily:"inherit", fontSize:11, fontWeight:500, padding:"4px 8px", borderRadius:4, cursor:"pointer", marginBottom:1, background: on ? `${acc}18` : "transparent", color: on ? acc : "#6b7888", transition:"all .1s" }}>
                <span style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <span style={{ width:7, height:7, borderRadius:2, background:acc, flexShrink:0, boxShadow: on ? `0 0 5px ${acc}` : "none" }}/>
                  {c}
                </span>
                <span style={{ fontFamily:"monospace", fontSize:10, opacity:.5 }}>{count}</span>
              </button>
            );
          })}
        </nav>

        {/* Selected detail */}
        {selected && (
          <div style={{ padding:"12px 14px", borderTop:"1px solid rgba(255,255,255,.07)", background:"#0f1318" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
              <div style={{ width:36, height:36, borderRadius:7, background:`${CAT_COLOR[selected.cat]}18`, border:`1px solid ${CAT_COLOR[selected.cat]}40`, display:"grid", placeItems:"center", color:CAT_COLOR[selected.cat] }}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ shapeRendering:"geometricPrecision", overflow:"visible" }}>
                  {selected.el}
                </svg>
              </div>
              <div>
                <div style={{ fontSize:12, fontWeight:600 }}>{selected.label}</div>
                <div style={{ fontSize:10, color:CAT_COLOR[selected.cat], marginTop:1 }}>{selected.cat}</div>
              </div>
            </div>
            <div style={{ fontFamily:"monospace", fontSize:10, color:"#3c4651", wordBreak:"break-all", lineHeight:1.5, marginBottom:8 }}>
              public/icons/{selected.cat.toLowerCase()}/{selected.id}.svg
            </div>
            <button onClick={() => navigator.clipboard.writeText(`public/icons/${selected.cat.toLowerCase()}/${selected.id}.svg`)}
              style={{ width:"100%", padding:"5px 0", borderRadius:5, border:"1px solid rgba(255,255,255,.1)", background:"transparent", color:"#6b7888", fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>
              경로 복사
            </button>
          </div>
        )}
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <main ref={mainRef} style={{ overflowY:"auto", height:"100%" }}>
        {/* Sticky header */}
        <div style={{ position:"sticky", top:0, zIndex:10, background:"rgba(13,17,23,.93)", backdropFilter:"blur(14px)", borderBottom:"1px solid rgba(255,255,255,.07)", padding:"10px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
            <div style={{ fontWeight:700, fontSize:14, letterSpacing:"-.02em" }}>
              {filterCat === "All" ? "All Icons" : filterCat}
            </div>
            <div style={{ fontFamily:"monospace", fontSize:11, color:"#3c4651" }}>
              {filtered.length} / {ICONS.length}
              {search && <span style={{ color:ACCENT, marginLeft:6 }}>"{search}"</span>}
            </div>
          </div>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <span style={{ fontSize:11, color:"#3c4651" }}>hover → id · click → select</span>
          </div>
        </div>

        {/* Icon grid */}
        <div style={{ padding:"24px 24px 80px" }}>
          {filtered.length === 0 && (
            <div style={{ padding:"60px 0", textAlign:"center", color:"#3c4651" }}>
              <div style={{ fontSize:32, marginBottom:12 }}>◎</div>
              <div>"{search}" 검색 결과 없음</div>
            </div>
          )}

          {Array.from(grouped.entries()).map(([cat, icons]) => (
            <div key={cat} style={{ marginBottom:28 }}>
              {/* Category header */}
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                <div style={{ width:8, height:8, borderRadius:2, background:CAT_COLOR[cat], boxShadow:`0 0 6px ${CAT_COLOR[cat]}80` }}/>
                <span style={{ fontSize:11, fontWeight:700, color:"#6b7888", textTransform:"uppercase", letterSpacing:".07em" }}>{cat}</span>
                <span style={{ fontFamily:"monospace", fontSize:10, color:"#3c4651", opacity:.6 }}>{icons.length}</span>
                <div style={{ flex:1, height:1, background:"rgba(255,255,255,.06)" }}/>
              </div>

              {/* Icons */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:5, padding:"12px 14px", background:"#161b22", border:"1px solid rgba(255,255,255,.06)", borderRadius:12, boxShadow:"0 1px 3px rgba(0,0,0,.15),inset 0 1px 0 rgba(255,255,255,.03)" }}>
                {icons.map(icon => (
                  <div key={icon.id}
                    style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}
                    onMouseEnter={() => setHovId(icon.id)}
                    onMouseLeave={() => setHovId(null)}>
                    <IconBtn icon={icon} size={44} active={activeId === icon.id}
                      onClick={() => setActiveId(activeId === icon.id ? null : icon.id)} />
                    <div style={{ fontSize:9, fontFamily:"monospace", textAlign:"center", maxWidth:52, lineHeight:1.3,
                      color: activeId===icon.id ? CAT_COLOR[icon.cat] : hovId===icon.id ? "#94a1b0" : "#3c4651",
                      transition:"color .1s" }}>
                      {hovId===icon.id ? icon.id : icon.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// ─── Showcase helpers ────────────────────────────────────────────────────────
function ViewHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-.02em", color: "#e6e9ed" }}>{title}</div>
      <div style={{ fontSize: 12, color: "#6b7888", marginTop: 3 }}>{subtitle}</div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontSize: 10.5, fontWeight: 700, color: "#6b7888", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 }}>{title}</div>
      <div style={{ padding: 18, background: "#161b22", border: "1px solid rgba(255,255,255,.06)", borderRadius: 12, display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center" }}>
        {children}
      </div>
    </div>
  );
}

// ─── Controls (shadcn 라이브 데모) ───────────────────────────────────────────
function ControlsView() {
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px" }}>
      <ViewHeader title="Controls" subtitle="shadcn 컴포넌트 라이브 데모 (components/ui)" />

      <Panel title="Button — variants">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
        <Button disabled>Disabled</Button>
      </Panel>

      <Panel title="Button — sizes">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
      </Panel>

      <Panel title="Badge">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </Panel>

      <Panel title="Input / Textarea">
        <div style={{ display: "grid", gap: 8, minWidth: 260 }}>
          <Label>라벨</Label>
          <Input placeholder="텍스트 입력…" />
          <Textarea placeholder="여러 줄 입력…" />
        </div>
      </Panel>

      <Panel title="Selection — Checkbox / Switch / Radio">
        <label style={{ display: "flex", gap: 8, alignItems: "center", color: "#e6e9ed" }}><Checkbox defaultChecked /> Checkbox</label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", color: "#e6e9ed" }}><Switch defaultChecked /> Switch</label>
        <RadioGroup defaultValue="a">
          <div style={{ display: "flex", gap: 16 }}>
            <label style={{ display: "flex", gap: 6, alignItems: "center", color: "#e6e9ed" }}><RadioGroupItem value="a" /> Option A</label>
            <label style={{ display: "flex", gap: 6, alignItems: "center", color: "#e6e9ed" }}><RadioGroupItem value="b" /> Option B</label>
          </div>
        </RadioGroup>
      </Panel>

      <Panel title="Slider / Progress">
        <div style={{ minWidth: 280, display: "grid", gap: 20 }}>
          <Slider defaultValue={[50]} max={100} step={1} />
          <Progress value={66} />
        </div>
      </Panel>

      <Panel title="Tabs">
        <div style={{ minWidth: 340 }}>
          <Tabs defaultValue="one">
            <TabsList>
              <TabsTrigger value="one">Tab One</TabsTrigger>
              <TabsTrigger value="two">Tab Two</TabsTrigger>
            </TabsList>
            <TabsContent value="one"><div style={{ color: "#e6e9ed", paddingTop: 10 }}>첫 번째 탭 내용</div></TabsContent>
            <TabsContent value="two"><div style={{ color: "#e6e9ed", paddingTop: 10 }}>두 번째 탭 내용</div></TabsContent>
          </Tabs>
        </div>
      </Panel>
    </div>
  );
}

// ─── Colors (디자인 토큰 라이브 스와치) ──────────────────────────────────────
function ColorsView() {
  const tokens = [
    "background", "foreground", "card", "popover", "primary", "primary-foreground",
    "secondary", "secondary-foreground", "muted", "muted-foreground", "accent", "accent-foreground",
    "destructive", "border", "input", "ring", "chart-1", "chart-2", "chart-3", "chart-4", "chart-5",
  ];
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px" }}>
      <ViewHeader title="Colors" subtitle="디자인 토큰 (theme.css) — 라이브 스와치 · var(--token)" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 12 }}>
        {tokens.map((t) => (
          <div key={t} style={{ border: "1px solid rgba(255,255,255,.08)", borderRadius: 10, overflow: "hidden", background: "#161b22" }}>
            <div style={{ height: 56, background: `var(--${t})`, borderBottom: "1px solid rgba(255,255,255,.06)" }} />
            <div style={{ padding: "8px 10px" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#e6e9ed" }}>{t}</div>
              <div style={{ fontFamily: "monospace", fontSize: 10, color: "#6b7888", marginTop: 2 }}>--{t}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Typography ──────────────────────────────────────────────────────────────
function TypographyView() {
  const samples = [
    { label: "Display / 48", size: 48, weight: 700 },
    { label: "H1 / 32", size: 32, weight: 700 },
    { label: "H2 / 24", size: 24, weight: 600 },
    { label: "H3 / 20", size: 20, weight: 600 },
    { label: "Body / 16", size: 16, weight: 400 },
    { label: "Small / 13", size: 13, weight: 400 },
    { label: "Caption / 11", size: 11, weight: 500 },
  ];
  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "24px 28px 80px" }}>
      <ViewHeader title="Typography" subtitle="크기 · 굵기 스케일" />
      <div style={{ display: "grid", gap: 18, maxWidth: 760 }}>
        {samples.map((s) => (
          <div key={s.label} style={{ borderBottom: "1px solid rgba(255,255,255,.06)", paddingBottom: 14 }}>
            <div style={{ fontFamily: "monospace", fontSize: 10, color: "#6b7888", marginBottom: 6 }}>{s.label} · weight {s.weight}</div>
            <div style={{ fontSize: s.size, fontWeight: s.weight, color: "#e6e9ed", lineHeight: 1.25 }}>
              조선소 블록 3D 뷰어 · Shipyard Block Viewer 0123
            </div>
          </div>
        ))}
        <div>
          <div style={{ fontFamily: "monospace", fontSize: 10, color: "#6b7888", marginBottom: 6 }}>Mono</div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14, color: "#5fc8da" }}>const tile = manifest.tiles[0];</div>
        </div>
      </div>
    </div>
  );
}

// ─── App shell: 탭 (Icons / Controls / Colors / Typography) ──────────────────
export default function App() {
  const [view, setView] = useState<"icons" | "controls" | "colors" | "typography">("icons");
  const TABS = [
    { id: "icons" as const, label: "Icons" },
    { id: "controls" as const, label: "Controls" },
    { id: "colors" as const, label: "Colors" },
    { id: "typography" as const, label: "Typography" },
  ];
  return (
    <div className="dark" style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#0d1117", color: "#e6e9ed", fontFamily: "'Inter',system-ui,sans-serif", fontSize: 13 }}>
      <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "9px 16px", borderBottom: "1px solid rgba(255,255,255,.08)", flexShrink: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 13.5, letterSpacing: "-.02em", marginRight: 14 }}>Style Guide</div>
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setView(t.id)}
            style={{ border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 12.5, fontWeight: 600, padding: "6px 14px", borderRadius: 7,
              background: view === t.id ? "rgba(95,200,218,.14)" : "transparent", color: view === t.id ? "#5fc8da" : "#6b7888", transition: "all .12s" }}>
            {t.label}
          </button>
        ))}
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        {view === "icons" && <IconsView />}
        {view === "controls" && <ControlsView />}
        {view === "colors" && <ColorsView />}
        {view === "typography" && <TypographyView />}
      </div>
    </div>
  );
}
