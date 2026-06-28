import { useState, useEffect, useRef } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────
type Theme = "dark" | "light";
type Density = "comfortable" | "compact";

// ─── Nav sections ───────────────────────────────────────────────────────────
const NAV = [
  { id: "overview",    label: "Overview",       group: "Introduction" },
  { id: "color",       label: "Color",           group: "Foundations" },
  { id: "typography",  label: "Typography",      group: "Foundations" },
  { id: "spacing",     label: "Spacing",         group: "Foundations" },
  { id: "elevation",   label: "Elevation & Radius", group: "Foundations" },
  { id: "motion",      label: "Motion",          group: "Foundations" },
  { id: "buttons",     label: "Buttons",         group: "Components" },
  { id: "forms",       label: "Form Controls",   group: "Components" },
  { id: "navigation",  label: "Navigation",      group: "Components" },
  { id: "display",     label: "Display",         group: "Components" },
  { id: "tree",        label: "Tree / Explorer", group: "Components" },
  { id: "overlays",    label: "Overlays",        group: "Components" },
  { id: "icons",       label: "Icons & Controls", group: "Components" },
  { id: "dataviz",     label: "Data Viz",        group: "Viewer-Specific" },
  { id: "panel",       label: "Panel Mockup",    group: "Viewer-Specific" },
  { id: "shell",       label: "React Shell",     group: "Viewer-Specific" },
  { id: "login",       label: "Login Entry",     group: "Viewer-Specific" },
] as const;

// ─── Helpers ─────────────────────────────────────────────────────────────────
const v = (token: string) =>
  typeof window !== "undefined"
    ? getComputedStyle(document.documentElement).getPropertyValue(token).trim()
    : "";

// ─── Sub-components ──────────────────────────────────────────────────────────

function SectionTitle({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div id={id} style={{ scrollMarginTop: 24, marginBottom: 32 }}>
      <div style={{
        display: "flex", alignItems: "baseline", gap: 12,
        paddingBottom: 12, borderBottom: "1px solid var(--border-base)",
        marginBottom: note ? 8 : 0,
      }}>
        <h2 style={{
          margin: 0, fontSize: "var(--text-xl)", fontWeight: "var(--fw-semibold)",
          letterSpacing: "-0.02em", color: "var(--on-surface)",
        }}>{title}</h2>
      </div>
      {note && <p style={{ margin: "8px 0 0", fontSize: "var(--text-sm)", color: "var(--on-surface-muted)" }}>{note}</p>}
    </div>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{
      margin: "24px 0 12px", fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)",
      color: "var(--on-surface-dim)", textTransform: "uppercase", letterSpacing: "0.08em",
    }}>{children}</h3>
  );
}

function TokenPill({ name, value }: { name: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(`var(${name})`); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
        border: "1px solid var(--border-base)", borderRadius: "var(--radius-sm)",
        background: "var(--surface-2)", padding: "2px 8px", transition: "all 140ms ease",
        fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)",
        color: copied ? "var(--status-ok)" : "var(--on-surface-muted)",
      }}
    >
      {copied ? "✓ copied" : name}
    </button>
  );
}

// Color Swatch
function Swatch({ color, name, value, dark }: { color: string; name: string; value?: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <div
      onClick={() => { navigator.clipboard.writeText(value || color); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      style={{
        cursor: "pointer", borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-base)", overflow: "hidden",
        background: "var(--surface-1)", transition: "transform 140ms var(--ease-out), box-shadow 140ms var(--ease-out)",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--elev-2)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ""; (e.currentTarget as HTMLDivElement).style.boxShadow = ""; }}
    >
      <div style={{ height: 48, background: color }} />
      <div style={{ padding: "8px 10px" }}>
        <div style={{ fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", color: "var(--on-surface)", lineHeight: 1.3 }}>{name}</div>
        <div style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)", marginTop: 2 }}>
          {copied ? "✓ copied" : (value || color)}
        </div>
      </div>
    </div>
  );
}

// Stat Row (Viewer-specific)
function StatRow({ label, value, unit, status }: { label: string; value: string; unit?: string; status?: "ok" | "warn" | "danger" }) {
  const statusColor = status === "ok" ? "var(--status-ok)" : status === "warn" ? "var(--status-warn)" : status === "danger" ? "var(--status-danger)" : "var(--on-surface)";
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "var(--row-h)", padding: "0 var(--pad-panel)",
      borderBottom: "1px solid var(--border-base)",
      transition: "background 80ms ease",
    }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "var(--surface-2)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = ""; }}
    >
      <span style={{ fontSize: "var(--text-sm)", color: "var(--on-surface-muted)", letterSpacing: "0.01em" }}>{label}</span>
      <span style={{ fontSize: "var(--text-sm)", fontFamily: "var(--font-mono)", color: statusColor, fontWeight: "var(--fw-medium)" }}>
        {value}{unit && <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)", marginLeft: 3 }}>{unit}</span>}
      </span>
    </div>
  );
}

// Badge
function Badge({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "ok" | "warn" | "danger" | "info" | "cat1" | "cat2" | "cat3" | "cat4" }) {
  const styles: Record<string, { bg: string; color: string; border: string }> = {
    default: { bg: "var(--surface-2)", color: "var(--on-surface-muted)", border: "var(--border-base)" },
    ok:      { bg: "var(--status-ok-bg)", color: "var(--status-ok)", border: "transparent" },
    warn:    { bg: "var(--status-warn-bg)", color: "var(--status-warn)", border: "transparent" },
    danger:  { bg: "var(--status-danger-bg)", color: "var(--status-danger)", border: "transparent" },
    info:    { bg: "var(--status-info-bg)", color: "var(--status-info)", border: "transparent" },
    cat1:    { bg: "rgba(22,163,74,0.15)", color: "var(--viz-1)", border: "transparent" },
    cat2:    { bg: "rgba(37,99,235,0.15)", color: "var(--viz-2)", border: "transparent" },
    cat3:    { bg: "rgba(217,119,6,0.15)", color: "var(--viz-3)", border: "transparent" },
    cat4:    { bg: "rgba(220,38,38,0.15)", color: "var(--viz-4)", border: "transparent" },
  };
  const s = styles[variant] || styles.default;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "2px 8px",
      fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)",
      borderRadius: "var(--radius-full)", background: s.bg,
      color: s.color, border: `1px solid ${s.border}`,
      letterSpacing: "0.02em",
    }}>{children}</span>
  );
}

// Progress Bar
function ProgressBar({ value, max = 100, color }: { value: number; max?: number; color?: string }) {
  return (
    <div style={{
      height: 6, borderRadius: "var(--radius-full)", background: "var(--surface-sunken)",
      overflow: "hidden",
    }}>
      <div style={{
        height: "100%", width: `${(value / max) * 100}%`,
        background: color || "var(--interactive)", borderRadius: "var(--radius-full)",
        transition: "width 320ms var(--ease-out)",
      }} />
    </div>
  );
}

// LOD Distribution Bar
function LODBar({ l0 = 25, l1 = 35, l2 = 25, l3 = 15 }: { l0?: number; l1?: number; l2?: number; l3?: number }) {
  const segs = [
    { pct: l0, color: "var(--viz-lod0)", label: "L0" },
    { pct: l1, color: "var(--viz-lod1)", label: "L1" },
    { pct: l2, color: "var(--viz-lod2)", label: "L2" },
    { pct: l3, color: "var(--viz-lod3)", label: "L3" },
  ];
  return (
    <div>
      <div style={{ display: "flex", height: 12, borderRadius: "var(--radius-full)", overflow: "hidden", gap: 1 }}>
        {segs.map(s => (
          <div key={s.label} style={{ flex: s.pct, background: s.color }} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
        {segs.map(s => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color }} />
            <span style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)" }}>
              {s.label} <span style={{ color: "var(--on-surface)" }}>{s.pct}%</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Heatmap Legend
function HeatmapLegend({ label = "Weight", min = "0 kg", max = "24,800 kg" }: { label?: string; min?: string; max?: string }) {
  return (
    <div>
      <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginBottom: 6 }}>{label}</div>
      <div style={{
        height: 12, borderRadius: "var(--radius-full)",
        background: "linear-gradient(to right, #2563eb, #16a34a, #d97706, #dc2626)",
      }} />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)" }}>{min}</span>
        <span style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)" }}>{max}</span>
      </div>
    </div>
  );
}

// Tree Row
function TreeRow({ level = 0, icon, label, count, selected = false, expanded = false }: {
  level?: number; icon?: string; label: string; count?: number; selected?: boolean; expanded?: boolean;
}) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 4,
      height: "var(--row-h)", paddingLeft: `${8 + level * 16}px`, paddingRight: 8,
      background: selected ? "var(--interactive-subtle)" : undefined,
      borderLeft: selected ? "2px solid var(--interactive)" : "2px solid transparent",
      cursor: "pointer", transition: "background 80ms ease",
      fontSize: "var(--text-sm)", color: selected ? "var(--interactive)" : "var(--on-surface)",
    }}
      onMouseEnter={e => { if (!selected) (e.currentTarget as HTMLDivElement).style.background = "var(--surface-2)"; }}
      onMouseLeave={e => { if (!selected) (e.currentTarget as HTMLDivElement).style.background = ""; }}
    >
      <span style={{ fontSize: 10, color: "var(--on-surface-dim)", minWidth: 12 }}>
        {count != null ? (expanded ? "▾" : "▸") : " "}
      </span>
      {icon && <span style={{ fontSize: 12 }}>{icon}</span>}
      <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
      {count != null && (
        <span style={{
          fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-dim)",
          background: "var(--surface-2)", borderRadius: "var(--radius-sm)", padding: "0 4px", minWidth: 24, textAlign: "center",
        }}>{count}</span>
      )}
    </div>
  );
}

// KPI Gauge
function KPIGauge({ label, value, target = 1.0, unit = "" }: { label: string; value: number; target?: number; unit?: string }) {
  const pct = Math.min(value / target, 1.2);
  const color = value >= 1.0 ? "var(--status-ok)" : value >= 0.8 ? "var(--status-warn)" : "var(--status-danger)";
  const r = 28, circ = 2 * Math.PI * r;
  const dash = circ * Math.min(pct, 1);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{ position: "relative", width: 72, height: 72 }}>
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r={r} fill="none" stroke="var(--surface-sunken)" strokeWidth="7" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="7"
            strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
            transform="rotate(-90 36 36)" style={{ transition: "stroke-dasharray 400ms var(--ease-out)" }} />
        </svg>
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: "var(--text-md)", fontWeight: "var(--fw-semibold)", fontFamily: "var(--font-mono)", color }}>{value.toFixed(2)}</span>
          <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>{unit}</span>
        </div>
      </div>
      <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", fontWeight: "var(--fw-medium)" }}>{label}</span>
    </div>
  );
}

// Segmented Control
function SegmentedControl({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{
      display: "inline-flex", background: "var(--surface-2)", border: "1px solid var(--border-base)",
      borderRadius: "var(--radius-md)", padding: 2, gap: 2,
    }}>
      {options.map(opt => (
        <button key={opt} onClick={() => onChange(opt)} style={{
          border: "none", cursor: "pointer", fontFamily: "var(--font-ui)",
          fontSize: "var(--text-sm)", fontWeight: "var(--fw-medium)",
          padding: "4px 12px", borderRadius: "var(--radius-sm)",
          background: value === opt ? "var(--surface-1)" : "transparent",
          color: value === opt ? "var(--on-surface)" : "var(--on-surface-muted)",
          boxShadow: value === opt ? "var(--elev-1)" : "none",
          transition: "all 140ms var(--ease-out)",
        }}>{opt}</button>
      ))}
    </div>
  );
}

// Range Slider
function Slider({ value, onChange, label }: { value: number; onChange: (v: number) => void; label?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {label && <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", minWidth: 60 }}>{label}</span>}
      <input type="range" min={0} max={100} value={value} onChange={e => onChange(Number(e.target.value))}
        style={{ flex: 1, accentColor: "var(--interactive)", cursor: "pointer" }} />
      <span style={{ fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)", minWidth: 28, textAlign: "right" }}>
        {value}
      </span>
    </div>
  );
}

// Toast
function Toast({ message, variant = "default" }: { message: string; variant?: "default" | "ok" | "warn" | "danger" }) {
  const configs = {
    default: { bg: "var(--surface-1)", color: "var(--on-surface)", border: "var(--border-strong)", accent: "" },
    ok:      { bg: "var(--status-ok-bg)", color: "var(--status-ok)", border: "var(--status-ok)", accent: "✓" },
    warn:    { bg: "var(--status-warn-bg)", color: "var(--status-warn)", border: "var(--status-warn)", accent: "⚠" },
    danger:  { bg: "var(--status-danger-bg)", color: "var(--status-danger)", border: "var(--status-danger)", accent: "✕" },
  };
  const c = configs[variant];
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px",
      background: c.bg, border: `1px solid ${c.border}`, borderRadius: "var(--radius-md)",
      boxShadow: "var(--elev-3)", fontSize: "var(--text-sm)", color: c.color,
      fontWeight: "var(--fw-medium)",
    }}>
      {c.accent && <span>{c.accent}</span>}
      {message}
    </div>
  );
}

// Motion Spec Row
function MotionRow({ token, ms, easing }: { token: string; ms: number; easing: string }) {
  const [active, setActive] = useState(false);
  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: 16,
        padding: "10px 16px", borderRadius: "var(--radius-md)", cursor: "pointer",
        background: "var(--surface-1)", border: "1px solid var(--border-base)",
      }}
      onClick={() => { setActive(true); setTimeout(() => setActive(false), ms + 200); }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: "var(--radius-md)", background: "var(--interactive)",
        transform: active ? "translateX(100px) scale(0.9)" : "translateX(0) scale(1)",
        transition: `all ${ms}ms ${easing}`,
      }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--on-surface)" }}>var({token})</div>
        <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginTop: 2 }}>{ms}ms · {easing}</div>
      </div>
      <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>click</span>
    </div>
  );
}

// ─── Icon Definitions ────────────────────────────────────────────────────────
import { ICONS as ICONS_V1, CAT_COLOR as CAT_COLOR_V1 } from "./iconData";

type IconCat = "View" | "Display" | "Selection" | "Measure" | "Tools" | "Playback" | "Tree" | "General";

const CAT_COLOR: Record<IconCat, string> = {
  View:      "#5fc8da",
  Display:   "#a78bfa",
  Selection: "#fbbf24",
  Measure:   "#4ade80",
  Tools:     "#fb923c",
  Playback:  "#60a5fa",
  Tree:      "#f472b6",
  General:   "#94a1b0",
  ...CAT_COLOR_V1,
};

const ICONS: { id: string; label: string; cat: IconCat; el: React.ReactNode }[] = [
  // ── View ──
  { id:"orbit",     cat:"View",    label:"Orbit",
    el:<><path d="M4.5 5.5A7 7 0 1 0 17.5 10"/><path d="M15 2.5l2.5 3.5-3.5.5"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },
  { id:"pan",       cat:"View",    label:"Pan",
    el:<><path d="M10 3v4M10 13v4M3 10h4M13 10h4"/><path d="M8.5 4.5 10 3l1.5 1.5M8.5 15.5 10 17l1.5-1.5M4.5 8.5 3 10l1.5 1.5M15.5 8.5 17 10l-1.5 1.5"/></> },
  { id:"zoomIn",    cat:"View",    label:"Zoom In",
    el:<><circle cx="8.5" cy="8.5" r="5"/><path d="m13 13 4.5 4.5M6.5 8.5h4M8.5 6.5v4"/></> },
  { id:"zoomOut",   cat:"View",    label:"Zoom Out",
    el:<><circle cx="8.5" cy="8.5" r="5"/><path d="m13 13 4.5 4.5M6.5 8.5h4"/></> },
  { id:"zoomFit",   cat:"View",    label:"Zoom Fit",
    el:<><path d="M3.5 7V3.5H7M13 3.5h3.5V7M16.5 13v3.5H13M7 16.5H3.5V13"/><circle cx="10" cy="10" r="2.5"/></> },
  { id:"home",      cat:"View",    label:"Home",
    el:<><path d="M3 10.5 10 3.5l7 7"/><path d="M6 8.5V17h3v-4h2v4h3V8.5"/></> },
  { id:"viewTop",   cat:"View",    label:"Top View",
    el:<><rect x="4" y="8" width="12" height="9" rx="1.5"/><path d="M10 3.5V7M8.5 5 10 3.5l1.5 1.5"/></> },
  { id:"viewFront", cat:"View",    label:"Front View",
    el:<><rect x="4.5" y="5" width="11" height="11" rx="1.5"/><path d="M2.5 5.5 4.5 7M2.5 14.5 4.5 13"/></> },
  { id:"viewRight", cat:"View",    label:"Right View",
    el:<><rect x="4.5" y="5" width="11" height="11" rx="1.5"/><path d="M17.5 5.5 15.5 7M17.5 14.5 15.5 13"/></> },
  { id:"cube3d",    cat:"View",    label:"Perspective",
    el:<><path d="M10 3 17 7v7L10 18 3 14V7z"/><path d="M10 3v15M3 7l7 4 7-4"/></> },
  { id:"ortho",     cat:"View",    label:"Orthographic",
    el:<><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/></> },
  { id:"resetView", cat:"View",    label:"Reset View",
    el:<><path d="M4 10a6 6 0 1 1 1.76 4.24"/><path d="M4 14.5V10H8.5"/></> },

  // ── Display ──
  { id:"solid",     cat:"Display", label:"Solid",
    el:<><path d="M10 2.5 18 7v7L10 18.5 2 14V7z"/><path d="M10 2.5v16M2 7l8 4.5 8-4.5" strokeWidth="1"/><path d="M10 11.5 2 7M10 11.5l8-4.5" strokeWidth="1" strokeOpacity=".4"/></> },
  { id:"wireframe", cat:"Display", label:"Wireframe",
    el:<><path d="M10 2.5 18 7v7L10 18.5 2 14V7z"/><path d="M10 2.5v16M2 7l8 4.5 8-4.5"/><path d="M2 14l8-4.5M18 14l-8-4.5" strokeDasharray="2 1.5"/></> },
  { id:"xray",      cat:"Display", label:"X-Ray",
    el:<><path d="M10 2.5 18 7v7L10 18.5 2 14V7z" strokeOpacity=".5"/><path d="M10 2.5v16M2 7l8 4.5 8-4.5" strokeOpacity=".5"/><ellipse cx="10" cy="10.5" rx="4" ry="5" strokeDasharray="1.5 1.5"/></> },
  { id:"section",   cat:"Display", label:"Section",
    el:<><path d="M10 2.5 18 7v7L10 18.5 2 14V7z" strokeOpacity=".4"/><path d="M3 10.5h14" strokeWidth="2"/><path d="M3 10.5l3.5-3.5h7l3.5 3.5-3.5 3.5h-7z" fill="currentColor" fillOpacity=".15"/></> },
  { id:"edge",      cat:"Display", label:"Edge Highlight",
    el:<><path d="M10 2.5 18 7v7L10 18.5 2 14V7z" strokeWidth="2.5"/><path d="M10 2.5v16M2 7l8 4.5 8-4.5" strokeWidth=".75" strokeOpacity=".3"/></> },
  { id:"shaded",    cat:"Display", label:"Shaded",
    el:<><path d="M10 2.5 18 7v7L10 18.5 2 14V7z"/><path d="M10 2.5 2 7l8 4.5 8-4.5-8-4.5z" fill="currentColor" fillOpacity=".25"/><path d="M10 7v11.5" strokeWidth=".75"/></> },

  // ── Selection ──
  { id:"select",    cat:"Selection",label:"Select",
    el:<><path d="M5 3.5v13l3.5-3.5h7L5 3.5z"/><path d="M11.5 13l3.5 5" strokeWidth="2.5"/></> },
  { id:"boxSelect", cat:"Selection",label:"Box Select",
    el:<><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeDasharray="3 2"/><path d="M7 10h6M10 7v6" strokeOpacity=".4"/></> },
  { id:"isolate",   cat:"Selection",label:"Isolate",
    el:<><circle cx="10" cy="10" r="4" fill="currentColor" fillOpacity=".2"/><circle cx="10" cy="10" r="4"/><path d="M3.5 5 5.5 7M3.5 15l2-2M16.5 5l-2 2M16.5 15l-2-2" strokeOpacity=".35"/></> },
  { id:"hide",      cat:"Selection",label:"Hide",
    el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z" strokeOpacity=".4"/><path d="M3.5 3.5l13 13"/><circle cx="10" cy="10" r="2.5" strokeOpacity=".4"/></> },
  { id:"showAll",   cat:"Selection",label:"Show All",
    el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z"/><circle cx="10" cy="10" r="2.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
  { id:"selectAll", cat:"Selection",label:"Select All",
    el:<><rect x="3" y="7" width="10" height="10" rx="1.5"/><rect x="7" y="3" width="10" height="10" rx="1.5" strokeOpacity=".4"/><path d="M6 12l2.5 2.5L13 9.5"/></> },

  // ── Measure ──
  { id:"ruler",     cat:"Measure", label:"Ruler",
    el:<><rect x="2.5" y="7.5" width="15" height="5" rx="1"/><path d="M6 7.5v2M9 7.5v3M12 7.5v2M15 7.5v3"/></> },
  { id:"distance",  cat:"Measure", label:"Distance",
    el:<><circle cx="4" cy="10" r="1.5" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1.5" fill="currentColor" stroke="none"/><path d="M5.5 10h9M5.5 7.5V12.5M14.5 7.5V12.5"/></> },
  { id:"angle",     cat:"Measure", label:"Angle",
    el:<><path d="M4 16L10 4l6 12"/><path d="M6.5 11.5h7"/><path d="M9 7.5a3 3 0 0 1 2 0"/></> },
  { id:"area",      cat:"Measure", label:"Area",
    el:<><path d="M5 15.5l3-9 4 3 3-5.5 2 11.5H5z" strokeDasharray="2 1.5"/><path d="M5 15.5h13"/></> },
  { id:"radius",    cat:"Measure", label:"Radius",
    el:<><circle cx="10" cy="10" r="6.5"/><path d="M10 10l5 -4"/><circle cx="10" cy="10" r="1.2" fill="currentColor" stroke="none"/><path d="M14 5.5l1.5-.5-.5 1.5"/></> },
  { id:"callout",   cat:"Measure", label:"Callout",
    el:<><rect x="8" y="3.5" width="9" height="7" rx="1.5"/><path d="M8 8l-4 5h7.5"/><path d="M10.5 6h4M10.5 8.5h2.5"/></> },

  // ── Tools ──
  { id:"explode",   cat:"Tools",   label:"Explode",
    el:<><rect x="7.5" y="7.5" width="5" height="5" rx=".5"/><path d="M4.5 4.5l2.5 2.5M15.5 4.5l-2.5 2.5M4.5 15.5l2.5-2.5M15.5 15.5l-2.5-2.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none" fillOpacity=".4"/></> },
  { id:"sectionX",  cat:"Tools",   label:"Section X",
    el:<><path d="M10 3v14M3 10h14" strokeOpacity=".3"/><path d="M10 3v14" strokeWidth="2.5"/><path d="M2 8.5h16" strokeOpacity=".3"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeOpacity=".2"/></> },
  { id:"sectionY",  cat:"Tools",   label:"Section Y",
    el:<><path d="M10 3v14M3 10h14" strokeOpacity=".3"/><path d="M3 10h14" strokeWidth="2.5"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeOpacity=".2"/></> },
  { id:"sectionZ",  cat:"Tools",   label:"Section Z",
    el:<><path d="M3 6.5h14M3 13.5h14" strokeOpacity=".3"/><path d="M3 6.5h14" strokeWidth="2.5"/><rect x="3.5" y="3.5" width="13" height="13" rx="1" strokeOpacity=".2"/></> },
  { id:"annotation",cat:"Tools",   label:"Annotation",
    el:<><rect x="3" y="3" width="14" height="10" rx="1.5"/><path d="M7 17l3-4h7"/><path d="M6.5 7h7M6.5 9.5h5"/></> },
  { id:"snapshot",  cat:"Tools",   label:"Snapshot",
    el:<><path d="M3 7.5a1.5 1.5 0 0 1 1.5-1.5h1L7 4h6l1.5 2h1A1.5 1.5 0 0 1 17 7.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15.5z"/><circle cx="10" cy="11" r="3"/><circle cx="10" cy="11" r="1.2" fill="currentColor" stroke="none"/></> },
  { id:"compare",   cat:"Tools",   label:"Compare",
    el:<><rect x="2.5" y="4" width="7.5" height="12" rx="1.5"/><rect x="10" y="4" width="7.5" height="12" rx="1.5" strokeOpacity=".4"/><path d="M10 8.5V11.5M8.5 10H11.5" strokeOpacity=".6"/></> },
  { id:"reset",     cat:"Tools",   label:"Reset",
    el:<><path d="M4 10a6 6 0 1 1 1.76 4.24"/><path d="M4 6v4h4"/></> },

  // ── Playback ──
  { id:"play",      cat:"Playback",label:"Play",
    el:<><path d="M7 4.5l11 5.5-11 5.5V4.5z" fill="currentColor" fillOpacity=".2"/><path d="M7 4.5l11 5.5-11 5.5V4.5z"/></> },
  { id:"pause",     cat:"Playback",label:"Pause",
    el:<><rect x="4.5" y="4" width="4" height="12" rx="1.5" fill="currentColor" fillOpacity=".2"/><rect x="11.5" y="4" width="4" height="12" rx="1.5" fill="currentColor" fillOpacity=".2"/><rect x="4.5" y="4" width="4" height="12" rx="1.5"/><rect x="11.5" y="4" width="4" height="12" rx="1.5"/></> },
  { id:"stop",      cat:"Playback",label:"Stop",
    el:<><rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor" fillOpacity=".2"/><rect x="4" y="4" width="12" height="12" rx="2"/></> },
  { id:"skipPrev",  cat:"Playback",label:"Prev",
    el:<><path d="M4 4.5v11M8.5 10 17 4.5v11L8.5 10z" fill="currentColor" fillOpacity=".15"/><path d="M4 4.5v11M8.5 10 17 4.5v11L8.5 10z"/></> },
  { id:"skipNext",  cat:"Playback",label:"Next",
    el:<><path d="M16 4.5v11M11.5 10 3 4.5v11L11.5 10z" fill="currentColor" fillOpacity=".15"/><path d="M16 4.5v11M11.5 10 3 4.5v11L11.5 10z"/></> },
  { id:"rewind",    cat:"Playback",label:"Rewind",
    el:<><path d="M4 4.5v11"/><path d="M9 10 17 4.5v11L9 10z" fill="currentColor" fillOpacity=".1"/><path d="M9 10 17 4.5v11L9 10zM4 10l8-5.5v11L4 10z" fill="currentColor" fillOpacity=".15"/><path d="M4 4.5v11M4 10l8-5.5v11L4 10zM9 10l8-5.5v11L9 10z"/></> },
  { id:"fastFwd",   cat:"Playback",label:"Fast Fwd",
    el:<><path d="M16 4.5v11"/><path d="M11 10 3 4.5v11L11 10zM16 10l-8-5.5v11L16 10z"/></> },
  { id:"speed",     cat:"Playback",label:"Speed",
    el:<><path d="M10 17a7 7 0 1 1 4.95-2.05"/><path d="M10 10l3-4"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },

  // ── Tree ──
  { id:"block",     cat:"Tree",    label:"Block",
    el:<><path d="M10 2.5 18 6.5v8L10 18.5 2 14.5v-8z"/><path d="M10 2.5v16M2 6.5l8 4 8-4"/></> },
  { id:"assembly",  cat:"Tree",    label:"Assembly",
    el:<><rect x="3.5" y="10.5" width="5.5" height="5.5" rx="1"/><rect x="11" y="10.5" width="5.5" height="5.5" rx="1"/><rect x="7" y="4" width="6" height="5.5" rx="1"/><path d="M6.25 10.5V9M13.75 10.5V9M10 9.5v1"/></> },
  { id:"part",      cat:"Tree",    label:"Part",
    el:<><path d="M5 5h6.5l3.5 3.5V15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/><path d="M11.5 5v3.5H15"/></> },
  { id:"expandAll", cat:"Tree",    label:"Expand All",
    el:<><rect x="3" y="3" width="7" height="7" rx="1"/><path d="M6.5 5.5v4M4.5 7.5h4"/><path d="M10 12h7M10 15.5h7M12.5 7.5h4.5M8.5 12l1.5-1.5M8.5 15.5l1.5-1.5"/></> },
  { id:"collapseAll",cat:"Tree",   label:"Collapse",
    el:<><rect x="3" y="3" width="7" height="7" rx="1"/><path d="M4.5 6.5h4"/><path d="M10 12h7M10 15.5h7M12.5 7.5h4.5M8.5 12l1.5-1.5M8.5 15.5l1.5-1.5"/></> },
  { id:"filter",    cat:"Tree",    label:"Filter",
    el:<><path d="M3 4.5h14l-5 7v5.5l-4-2V11.5L3 4.5z"/></> },

  // ── General ──
  { id:"search",    cat:"General", label:"Search",
    el:<><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13.5 13.5 4 4"/></> },
  { id:"settings",  cat:"General", label:"Settings",
    el:<><circle cx="10" cy="10" r="3"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/></> },
  { id:"close",     cat:"General", label:"Close",
    el:<><path d="M4 4l12 12M16 4 4 16"/></> },
  { id:"info",      cat:"General", label:"Info",
    el:<><circle cx="10" cy="10" r="7.5"/><path d="M10 9v5"/><circle cx="10" cy="6.5" r=".75" fill="currentColor" stroke="none"/></> },
  { id:"warning",   cat:"General", label:"Warning",
    el:<><path d="M10 3.5 18 17H2L10 3.5z"/><path d="M10 9v4"/><circle cx="10" cy="15" r=".75" fill="currentColor" stroke="none"/></> },
  { id:"check",     cat:"General", label:"Check",
    el:<><path d="M3.5 10.5l4.5 4.5 8.5-9"/></> },
  { id:"plus",      cat:"General", label:"Plus",
    el:<><path d="M10 3v14M3 10h14"/></> },
  { id:"minus",     cat:"General", label:"Minus",
    el:<><path d="M3 10h14"/></> },
  { id:"eye",       cat:"General", label:"Eye",
    el:<><path d="M3 10s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z"/><circle cx="10" cy="10" r="2.5"/><circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/></> },
  { id:"copy",      cat:"General", label:"Copy",
    el:<><rect x="8" y="8" width="9" height="9" rx="1.5"/><path d="M12 8V5.5A1.5 1.5 0 0 0 10.5 4H5A1.5 1.5 0 0 0 3.5 5.5V11A1.5 1.5 0 0 0 5 12.5H7.5"/></> },
  { id:"trash",     cat:"General", label:"Delete",
    el:<><path d="M3.5 5.5h13M8.5 5.5V4h3v1.5"/><rect x="5" y="5.5" width="10" height="11" rx="1.5"/><path d="M8.5 9v5M11.5 9v5"/></> },
  { id:"link",      cat:"General", label:"Link",
    el:<><path d="M8 12.5H6A4.5 4.5 0 0 1 6 3.5h2M12 7.5h2A4.5 4.5 0 0 1 14 16.5h-2M7 10h6"/></> },
  { id:"layers",    cat:"General", label:"Layers",
    el:<><path d="M10 2.5 18 7 10 11.5 2 7z"/><path d="M2 11l8 4.5 8-4.5"/><path d="M2 14l8 4.5 8-4.5"/></> },
  { id:"grid",      cat:"General", label:"Grid",
    el:<><rect x="3" y="3" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="3" width="5.5" height="5.5" rx="1"/><rect x="3" y="11.5" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1"/></> },
  { id:"list",      cat:"General", label:"List",
    el:<><path d="M8 5h9M8 10h9M8 15h9"/><circle cx="4" cy="5" r="1.2" fill="currentColor" stroke="none"/><circle cx="4" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="4" cy="15" r="1.2" fill="currentColor" stroke="none"/></> },
  { id:"more",      cat:"General", label:"More",
    el:<><circle cx="5" cy="10" r="1.5" fill="currentColor" stroke="none"/><circle cx="10" cy="10" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"/></> },
];

// ver2(기본) + ver1(확장) 병합. 같은 (cat,id) 중복은 제거 — React key 충돌 + 중복 선택 방지. ver2 우선.
const ICONS_ALL = (() => {
  const seen = new Set<string>();
  return [...ICONS, ...ICONS_V1].filter(i => {
    const k = i.cat + "|" + i.id;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
})();

// ─── IconBtn Component ────────────────────────────────────────────────────────
function IconBtn({
  icon, label, cat, size = 44, active = false, disabled = false
}: {
  icon: React.ReactNode; label: string; cat: IconCat; size?: number; active?: boolean; disabled?: boolean;
}) {
  const [hov, setHov] = useState(false);
  const [copied, setCopied] = useState(false);
  const accent = CAT_COLOR[cat];

  const bg = active
    ? `linear-gradient(145deg, ${accent}cc, ${accent}99)`
    : hov
    ? `linear-gradient(145deg, var(--surface-2), var(--surface-1))`
    : `linear-gradient(145deg, var(--surface-1), var(--surface-sunken))`;

  const border = active
    ? `1.5px solid ${accent}`
    : hov
    ? `1.5px solid ${accent}88`
    : `1px solid var(--border-base)`;

  const shadow = active
    ? `0 0 0 3px ${accent}30, 0 2px 8px rgba(0,0,0,.2), inset 0 1px 0 rgba(255,255,255,.1)`
    : hov
    ? `0 0 0 2px ${accent}20, 0 2px 6px rgba(0,0,0,.15), inset 0 1px 0 rgba(255,255,255,.06)`
    : `0 1px 2px rgba(0,0,0,.1), inset 0 1px 0 rgba(255,255,255,.04)`;

  const color = active ? "#fff" : hov ? accent : "var(--on-surface-muted)";

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, width: 64, opacity: disabled ? 0.35 : 1 }}
      onClick={() => { if (!disabled) { setCopied(true); setTimeout(() => setCopied(false), 1200); } }}
    >
      <button
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        disabled={disabled}
        style={{
          width: size, height: size, display: "grid", placeItems: "center",
          background: bg, border, borderRadius: "var(--radius-md)",
          boxShadow: shadow, cursor: disabled ? "not-allowed" : "pointer",
          transition: "all 120ms var(--ease-out)",
          color,
        }}
      >
        <svg
          width={20} height={20} viewBox="0 0 20 20"
          fill="none" stroke="currentColor"
          strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
          style={{ display: "block", shapeRendering: "geometricPrecision" }}
        >
          {icon}
        </svg>
      </button>
      <span style={{
        fontSize: 10, color: copied ? accent : "var(--on-surface-dim)",
        fontFamily: "var(--font-mono)", letterSpacing: "0.01em",
        whiteSpace: "normal", maxWidth: 60, textAlign: "center", lineHeight: 1.2,
        overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
        wordBreak: "break-word", fontWeight: copied ? 600 : 400,
        transition: "color 120ms ease",
      }}>
        {copied ? "copied" : label}
      </span>
    </div>
  );
}

function ShellIconButton({
  icon, label, cat, size = 32, active = false
}: {
  icon: React.ReactNode; label: string; cat: IconCat; size?: number; active?: boolean;
}) {
  const [hov, setHov] = useState(false);
  const accent = active ? "var(--interactive)" : CAT_COLOR[cat];
  return (
    <button
      title={label}
      aria-label={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: size, height: size, display: "grid", placeItems: "center",
        background: active ? "var(--interactive-subtle)" : hov ? "var(--surface-2)" : "transparent",
        border: active ? "1px solid var(--border-accent)" : hov ? "1px solid var(--border-base)" : "1px solid transparent",
        borderRadius: "var(--radius-sm)", color: active || hov ? accent : "var(--on-surface-muted)",
        cursor: "pointer", transition: "all 120ms var(--ease-out)",
      }}
    >
      <svg
        width={18} height={18} viewBox="0 0 20 20"
        fill="none" stroke="currentColor"
        strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"
        style={{ display: "block", shapeRendering: "geometricPrecision" }}
      >
        {icon}
      </svg>
    </button>
  );
}

// ─── Icon Toolbar Row ─────────────────────────────────────────────────────────
function IconToolbar({ icons, cat }: { icons: typeof ICONS; cat: IconCat }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "repeat(auto-fill, 64px)", justifyContent: "start", gap: 8, padding: "12px 14px",
      background: "var(--surface-1)", border: "1px solid var(--border-base)",
      borderRadius: "var(--radius-lg)", boxShadow: "var(--elev-1)",
    }}>
      {icons.filter(i => i.cat === cat).map(i => (
        <div key={i.id} onClick={() => setActiveId(activeId === i.id ? null : i.id)}>
          <IconBtn icon={i.el} label={i.label} cat={i.cat} active={activeId === i.id} />
        </div>
      ))}
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [density, setDensity] = useState<Density>("comfortable");
  const [activeSection, setActiveSection] = useState("overview");
  const [sliderVal, setSliderVal] = useState(60);
  const [checkStates, setCheckStates] = useState({ a: true, b: false, c: true });
  const [activeTab, setActiveTab] = useState("parttree");
  const [sectionAxis, setSectionAxis] = useState("X");
  const [inputVal, setInputVal] = useState("");
  const mainRef = useRef<HTMLDivElement>(null);

  // Apply theme/density to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.density = density;
    document.documentElement.style.fontFamily = "var(--font-ui)";
  }, [theme, density]);

  // Scroll spy
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const handler = () => {
      const sections = NAV.map(n => document.getElementById(n.id));
      let current = "overview";
      sections.forEach(sec => {
        if (sec && el.scrollTop + 80 >= sec.offsetTop) current = sec.id;
      });
      setActiveSection(current);
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  // Colors data
  const grayRamp = [
    { name: "950", val: "var(--gray-950)", hex: "#0d1117" },
    { name: "900", val: "var(--gray-900)", hex: "#161b22" },
    { name: "800", val: "var(--gray-800)", hex: "#28303a" },
    { name: "700", val: "var(--gray-700)", hex: "#3c4651" },
    { name: "600", val: "var(--gray-600)", hex: "#515d6b" },
    { name: "500", val: "var(--gray-500)", hex: "#6b7888" },
    { name: "400", val: "var(--gray-400)", hex: "#94a1b0" },
    { name: "300", val: "var(--gray-300)", hex: "#b8c2cd" },
    { name: "200", val: "var(--gray-200)", hex: "#d6dde5" },
    { name: "100", val: "var(--gray-100)", hex: "#eef1f4" },
    { name: "50",  val: "var(--gray-50)",  hex: "#f6f8fa" },
    { name: "25",  val: "var(--gray-25)",  hex: "#fbfcfd" },
    { name: "0",   val: "var(--gray-0)",   hex: "#ffffff" },
  ];
  const brandRamp = [
    { name: "800", val: "var(--brand-800)", hex: "#114a5e" },
    { name: "700", val: "var(--brand-700)", hex: "#0d5d75" },
    { name: "600", val: "var(--brand-600)", hex: "#0a7591" },
    { name: "500", val: "var(--brand-500)", hex: "#0891b2" },
    { name: "400", val: "var(--brand-400)", hex: "#2bacc4" },
    { name: "300", val: "var(--brand-300)", hex: "#5fc8da" },
    { name: "200", val: "var(--brand-200)", hex: "#95dde9" },
    { name: "100", val: "var(--brand-100)", hex: "#c4ecf3" },
    { name: "50",  val: "var(--brand-50)",  hex: "#e6f7fb" },
  ];
  const semanticTokens = [
    { name: "surface-base",    label: "Surface Base",    val: "var(--surface-base)" },
    { name: "surface-1",       label: "Surface 1",       val: "var(--surface-1)" },
    { name: "surface-2",       label: "Surface 2",       val: "var(--surface-2)" },
    { name: "surface-sunken",  label: "Surface Sunken",  val: "var(--surface-sunken)" },
    { name: "on-surface",      label: "On Surface",      val: "var(--on-surface)" },
    { name: "interactive",     label: "Interactive",     val: "var(--interactive)" },
    { name: "status-ok",       label: "Status OK",       val: "var(--status-ok)" },
    { name: "status-warn",     label: "Status Warn",     val: "var(--status-warn)" },
    { name: "status-danger",   label: "Status Danger",   val: "var(--status-danger)" },
    { name: "viz-lod0",        label: "LOD 0",           val: "var(--viz-lod0)" },
    { name: "viz-lod1",        label: "LOD 1",           val: "var(--viz-lod1)" },
    { name: "viz-lod2",        label: "LOD 2",           val: "var(--viz-lod2)" },
    { name: "viz-lod3",        label: "LOD 3",           val: "var(--viz-lod3)" },
  ];

  const groups = Array.from(new Set(NAV.map(n => n.group)));

  return (
    <div style={{
      display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh",
      background: "var(--surface-base)", color: "var(--on-surface)",
      fontFamily: "var(--font-ui)", fontSize: "var(--text-md)",
      lineHeight: "var(--lh-normal)", transition: "background 200ms var(--ease-out), color 200ms var(--ease-out)",
    }}>

      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside style={{
        position: "sticky", top: 0, height: "100vh", overflowY: "auto",
        background: "var(--surface-1)", borderRight: "1px solid var(--border-base)",
        display: "flex", flexDirection: "column",
      }}>
        {/* Brand */}
        <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid var(--border-base)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: "var(--radius-md)", flexShrink: 0,
              background: "linear-gradient(135deg, var(--brand-400), var(--brand-700))",
              display: "grid", placeItems: "center",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.1) inset, var(--elev-2)",
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="2" y="9" width="12" height="2" rx="1" fill="white" opacity="0.9"/>
                <rect x="4" y="6" width="8" height="2" rx="1" fill="white" opacity="0.7"/>
                <rect x="6" y="3" width="4" height="2" rx="1" fill="white" opacity="0.5"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: "var(--fw-semibold)", fontSize: "var(--text-md)", letterSpacing: "-0.01em" }}>
                keelbase
              </div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginTop: 1 }}>
                Design Guide v1.0
              </div>
            </div>
          </div>

          {/* Theme / Density toggles */}
          <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>Theme</span>
              <div style={{
                display: "inline-flex", background: "var(--surface-2)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-sm)", padding: 2, gap: 2,
              }}>
                {(["dark", "light"] as Theme[]).map(t => (
                  <button key={t} onClick={() => setTheme(t)} style={{
                    border: "none", cursor: "pointer", fontFamily: "var(--font-ui)",
                    fontSize: "var(--text-xs)", fontWeight: "var(--fw-medium)",
                    padding: "3px 10px", borderRadius: "var(--radius-xs)",
                    background: theme === t ? "var(--surface-1)" : "transparent",
                    color: theme === t ? "var(--on-surface)" : "var(--on-surface-muted)",
                    boxShadow: theme === t ? "var(--elev-1)" : "none",
                    transition: "all 140ms var(--ease-out)",
                  }}>{t}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>Density</span>
              <div style={{
                display: "inline-flex", background: "var(--surface-2)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-sm)", padding: 2, gap: 2,
              }}>
                {(["comfortable", "compact"] as Density[]).map(d => (
                  <button key={d} onClick={() => setDensity(d)} style={{
                    border: "none", cursor: "pointer", fontFamily: "var(--font-ui)",
                    fontSize: "var(--text-xs)", fontWeight: "var(--fw-medium)",
                    padding: "3px 10px", borderRadius: "var(--radius-xs)",
                    background: density === d ? "var(--surface-1)" : "transparent",
                    color: density === d ? "var(--on-surface)" : "var(--on-surface-muted)",
                    boxShadow: density === d ? "var(--elev-1)" : "none",
                    transition: "all 140ms var(--ease-out)",
                  }}>{d === "comfortable" ? "cozy" : "compact"}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: "12px 8px", flex: 1 }}>
          {groups.map(group => (
            <div key={group} style={{ marginBottom: 16 }}>
              <div style={{
                fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)",
                color: "var(--on-surface-dim)", textTransform: "uppercase",
                letterSpacing: "0.08em", padding: "0 8px", marginBottom: 4,
              }}>{group}</div>
              {NAV.filter(n => n.group === group).map(item => (
                <button key={item.id} onClick={() => {
                  const el = document.getElementById(item.id);
                  if (el && mainRef.current) mainRef.current.scrollTo({ top: el.offsetTop - 20, behavior: "smooth" });
                }} style={{
                  display: "block", width: "100%", textAlign: "left", border: "none", cursor: "pointer",
                  fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)", fontWeight: "var(--fw-medium)",
                  padding: "5px 8px", borderRadius: "var(--radius-sm)",
                  background: activeSection === item.id ? "var(--interactive-subtle)" : "transparent",
                  color: activeSection === item.id ? "var(--interactive)" : "var(--on-surface-muted)",
                  transition: "all 100ms var(--ease-out)", marginBottom: 1,
                }}
                  onMouseEnter={e => { if (activeSection !== item.id) (e.currentTarget as HTMLButtonElement).style.background = "var(--surface-2)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--on-surface)"; }}
                  onMouseLeave={e => { if (activeSection !== item.id) { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = ""; } }}
                >{item.label}</button>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border-base)" }}>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>
            <span style={{ fontFamily: "var(--font-mono)" }}>48</span> components ·{" "}
            <span style={{ color: "var(--status-ok)", fontFamily: "var(--font-mono)" }}>WCAG AA</span>
          </div>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <main ref={mainRef} style={{ overflowY: "auto", height: "100vh" }}>
        <div style={{ maxWidth: 900, padding: "40px 48px 80px", margin: "0 auto" }}>

          {/* ── Overview ───────────────────────────────────────────────── */}
          <div id="overview" style={{ marginBottom: 64 }}>
            <div style={{
              background: "linear-gradient(135deg, var(--surface-1) 0%, var(--interactive-subtle) 100%)",
              border: "1px solid var(--border-base)", borderRadius: "var(--radius-xl)",
              padding: "40px 48px", marginBottom: 40, position: "relative", overflow: "hidden",
            }}>
              {/* Decorative grid */}
              <div style={{
                position: "absolute", inset: 0, opacity: 0.04,
                backgroundImage: "linear-gradient(var(--on-surface) 1px, transparent 1px), linear-gradient(90deg, var(--on-surface) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }} />
              {/* Decorative accent */}
              <div style={{
                position: "absolute", right: -40, top: -40, width: 200, height: 200,
                borderRadius: "50%", background: "var(--brand-400)", opacity: 0.08, filter: "blur(60px)",
              }} />
              <div style={{ position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <Badge variant="info">v1.0</Badge>
                  <Badge variant="ok">WCAG AA</Badge>
                  <Badge>48 Components</Badge>
                </div>
                <h1 style={{
                  margin: "0 0 16px", fontSize: "var(--text-3xl)", fontWeight: "var(--fw-bold)",
                  letterSpacing: "-0.04em", color: "var(--on-surface)", lineHeight: 1.1,
                }}>keelbase Design Guide</h1>
                <p style={{
                  margin: 0, fontSize: "var(--text-lg)", color: "var(--on-surface-muted)",
                  maxWidth: 540, lineHeight: "var(--lh-normal)",
                }}>
                  조선소 3D 뷰어의 단일 진실 소스 — 디자인 토큰 기반의 일관된 시각 언어.
                  Primitive → Semantic → Component 2계층 토큰 시스템.
                </p>

                {/* Quick stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 32 }}>
                  {[
                    { label: "Design Tokens", value: "120+", color: "var(--interactive)" },
                    { label: "Components", value: "48", color: "var(--status-ok)" },
                    { label: "Hardcoded Colors", value: "0", color: "var(--status-danger)" },
                    { label: "Token Coverage", value: "100%", color: "var(--status-ok)" },
                  ].map(stat => (
                    <div key={stat.label} style={{
                      background: "var(--surface-overlay)", backdropFilter: "blur(8px)",
                      border: "1px solid var(--border-base)", borderRadius: "var(--radius-md)", padding: "16px 20px",
                    }}>
                      <div style={{ fontSize: "var(--text-2xl)", fontWeight: "var(--fw-bold)", fontFamily: "var(--font-mono)", color: stat.color, letterSpacing: "-0.03em" }}>
                        {stat.value}
                      </div>
                      <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginTop: 4, fontWeight: "var(--fw-medium)" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 8 Design Principles */}
            <SubLabel>8 Design Principles</SubLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {[
                { icon: "◾", title: "Restraint", desc: "Neutral-dominant. Color = meaning only." },
                { icon: "⬡", title: "Systematic Scale", desc: "4/8px grid, modular type scale." },
                { icon: "⊞", title: "Density First", desc: "Engineering tools live in info density." },
                { icon: "⊙", title: "Accessibility", desc: "WCAG AA · clear focus · keyboard nav." },
                { icon: "◎", title: "Motion", desc: "Fast, purposeful. <200ms, ease-out." },
                { icon: "▣", title: "Hierarchy", desc: "Elevation system, clear surface layers." },
                { icon: "◈", title: "Data Viz", desc: "Categorical palette, legible at small sizes." },
                { icon: "☀", title: "Dark/Light Parity", desc: "Both modes, equal quality, day one." },
              ].map((p, i) => (
                <div key={i} style={{
                  background: "var(--surface-1)", border: "1px solid var(--border-base)",
                  borderRadius: "var(--radius-md)", padding: "16px",
                }}>
                  <div style={{ fontSize: 20, marginBottom: 8 }}>{p.icon}</div>
                  <div style={{ fontWeight: "var(--fw-semibold)", fontSize: "var(--text-sm)", marginBottom: 4 }}>{p.title}</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Color ──────────────────────────────────────────────────── */}
          <SectionTitle id="color" title="Color" note="Primitive 팔레트 → Semantic 역할 → Data-viz 범주형. 모든 UI는 var(--token)만 소비한다." />

          <SubLabel>Brand · Teal-Cyan</SubLabel>
          <div style={{ display: "flex", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border-base)", marginBottom: 24 }}>
            {brandRamp.map(c => (
              <div key={c.name} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ height: 48, background: c.val }} />
                <div style={{ padding: "6px 4px", background: "var(--surface-1)", fontSize: "var(--text-xs)", textAlign: "center" }}>
                  <div style={{ fontWeight: "var(--fw-semibold)", color: "var(--on-surface)" }}>{c.name}</div>
                  <div style={{ fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)", fontSize: 10 }}>{c.hex}</div>
                </div>
              </div>
            ))}
          </div>

          <SubLabel>Neutral · Cool Slate</SubLabel>
          <div style={{ display: "flex", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border-base)", marginBottom: 24 }}>
            {grayRamp.map(c => (
              <div key={c.name} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ height: 48, background: c.val }} />
                <div style={{ padding: "6px 4px", background: "var(--surface-1)", fontSize: "var(--text-xs)", textAlign: "center" }}>
                  <div style={{ fontWeight: "var(--fw-semibold)", color: "var(--on-surface)" }}>{c.name}</div>
                </div>
              </div>
            ))}
          </div>

          <SubLabel>Semantic Tokens — Mode-aware</SubLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 8, marginBottom: 24 }}>
            {semanticTokens.map(t => (
              <Swatch key={t.name} color={t.val} name={t.label} value={`--${t.name}`} />
            ))}
          </div>

          <SubLabel>Status Colors</SubLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
            {[
              { label: "OK / Success", bg: "var(--status-ok-bg)", fg: "var(--status-ok)", token: "--status-ok" },
              { label: "Warn", bg: "var(--status-warn-bg)", fg: "var(--status-warn)", token: "--status-warn" },
              { label: "Danger / Error", bg: "var(--status-danger-bg)", fg: "var(--status-danger)", token: "--status-danger" },
              { label: "Info", bg: "var(--status-info-bg)", fg: "var(--status-info)", token: "--status-info" },
            ].map(s => (
              <div key={s.label} style={{
                background: s.bg, border: `1px solid ${s.fg}30`,
                borderRadius: "var(--radius-md)", padding: "16px",
              }}>
                <div style={{ width: 24, height: 24, borderRadius: "var(--radius-sm)", background: s.fg, marginBottom: 10 }} />
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)", color: s.fg }}>{s.label}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: s.fg, opacity: 0.8, marginTop: 4 }}>{s.token}</div>
              </div>
            ))}
          </div>

          <SubLabel>Data-Viz Categorical Palette (8-color, theme-invariant)</SubLabel>
          <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap" }}>
            {["var(--viz-1)","var(--viz-2)","var(--viz-3)","var(--viz-4)","var(--viz-5)","var(--viz-6)","var(--viz-7)","var(--viz-8)"].map((c, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: 40, height: 40, borderRadius: "var(--radius-md)", background: c, boxShadow: "var(--elev-1)" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)" }}>viz-{i + 1}</span>
              </div>
            ))}
          </div>

          {/* ── Typography ─────────────────────────────────────────────── */}
          <SectionTitle id="typography" title="Typography" note="UI: Pretendard (한글 최적화) · Mono: JetBrains Mono (수치·코드)" />

          <SubLabel>Type Scale</SubLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 24 }}>
            {[
              { token: "--text-3xl", px: "30px", label: "Display / Page Title", fw: "700" },
              { token: "--text-2xl", px: "24px", label: "Section Heading", fw: "600" },
              { token: "--text-xl",  px: "18px", label: "Panel Heading / H2", fw: "600" },
              { token: "--text-lg",  px: "15px", label: "Sub-heading / Lead", fw: "500" },
              { token: "--text-md",  px: "13px", label: "Body (base)", fw: "400" },
              { token: "--text-sm",  px: "12px", label: "Secondary Label", fw: "400" },
              { token: "--text-xs",  px: "11px", label: "Caption / Meta", fw: "400" },
            ].map(t => (
              <div key={t.token} style={{
                display: "flex", alignItems: "baseline", gap: 20, padding: "10px 16px",
                borderRadius: "var(--radius-md)", background: "var(--surface-1)",
                border: "1px solid var(--border-base)",
              }}>
                <span style={{
                  fontSize: t.px, fontWeight: t.fw, letterSpacing: "-0.01em",
                  flex: 1, color: "var(--on-surface)", lineHeight: 1.2,
                }}>
                  {t.label}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", flexShrink: 0 }}>
                  {t.px}
                </span>
                <TokenPill name={t.token} value={t.px} />
              </div>
            ))}
          </div>

          <SubLabel>Monospace — JetBrains Mono</SubLabel>
          <div style={{
            background: "var(--surface-sunken)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-md)", padding: 20, fontFamily: "var(--font-mono)",
            marginBottom: 40,
          }}>
            {[
              { label: "FPS", value: "59.2", color: "var(--status-ok)" },
              { label: "Heap",  value: "1.24 GB", color: "var(--status-warn)" },
              { label: "Triangles", value: "12,844,032", color: "var(--on-surface)" },
              { label: "Draw Calls", value: "3,712", color: "var(--on-surface)" },
            ].map(row => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: "var(--text-sm)" }}>
                <span style={{ color: "var(--on-surface-muted)" }}>{row.label}</span>
                <span style={{ color: row.color, fontWeight: "var(--fw-medium)" }}>{row.value}</span>
              </div>
            ))}
          </div>

          {/* ── Spacing ────────────────────────────────────────────────── */}
          <SectionTitle id="spacing" title="Spacing" note="4/8px grid. var(--space-1) = 4px 기준." />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", minWidth: 80 }}>
                  --space-{n}
                </span>
                <div style={{
                  height: 20, width: `${n * 16}px`, background: "var(--interactive)", borderRadius: 3, opacity: 0.8,
                  minWidth: 4,
                }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>
                  {n * 4}px
                </span>
              </div>
            ))}
          </div>

          {/* ── Elevation & Radius ─────────────────────────────────────── */}
          <SectionTitle id="elevation" title="Elevation & Radius" />

          <SubLabel>Elevation</SubLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 32 }}>
            {[
              { label: "elev-0", token: "--elev-0", desc: "Flat · No shadow" },
              { label: "elev-1", token: "--elev-1", desc: "Panel · Cards" },
              { label: "elev-2", token: "--elev-2", desc: "Dropdowns · Popovers" },
              { label: "elev-3", token: "--elev-3", desc: "Dialogs · Toasts" },
            ].map((e, i) => (
              <div key={e.label} style={{
                background: "var(--surface-1)", borderRadius: "var(--radius-lg)",
                padding: 24, boxShadow: i === 0 ? "none" : `var(${e.token})`,
                border: i === 0 ? "1px solid var(--border-base)" : "none",
                display: "flex", flexDirection: "column", gap: 8,
              }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--interactive)" }}>{e.label}</span>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)" }}>{e.desc}</span>
              </div>
            ))}
          </div>

          <SubLabel>Border Radius</SubLabel>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 40 }}>
            {[
              { token: "--radius-xs",   px: "3px",   label: "xs" },
              { token: "--radius-sm",   px: "5px",   label: "sm" },
              { token: "--radius-md",   px: "8px",   label: "md" },
              { token: "--radius-lg",   px: "12px",  label: "lg" },
              { token: "--radius-xl",   px: "16px",  label: "xl" },
              { token: "--radius-full", px: "999px", label: "full" },
            ].map(r => (
              <div key={r.token} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 56, height: 56, background: "var(--interactive-subtle)",
                  border: "2px solid var(--interactive)", borderRadius: r.px,
                }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)" }}>{r.label}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--on-surface-dim)" }}>{r.px}</span>
              </div>
            ))}
          </div>

          {/* ── Motion ─────────────────────────────────────────────────── */}
          <SectionTitle id="motion" title="Motion" note="빠르고 목적 있는 모션. 200ms 이하, ease-out 기본. 클릭하여 미리보기." />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
            <MotionRow token="--dur-instant" ms={80}  easing="cubic-bezier(0.2,0.8,0.2,1)" />
            <MotionRow token="--dur-fast"    ms={140} easing="cubic-bezier(0.2,0.8,0.2,1)" />
            <MotionRow token="--dur-normal"  ms={200} easing="cubic-bezier(0.2,0.8,0.2,1)" />
            <MotionRow token="--dur-slow"    ms={320} easing="cubic-bezier(0.4,0,0.2,1)" />
          </div>

          {/* ── Buttons ────────────────────────────────────────────────── */}
          <SectionTitle id="buttons" title="Buttons" note="primary · secondary · ghost · danger · icon-button. 모든 인터랙티브 상태 포함." />

          {[
            { label: "Primary", variant: "primary" },
            { label: "Secondary", variant: "secondary" },
            { label: "Ghost", variant: "ghost" },
            { label: "Danger", variant: "danger" },
          ].map(({ label, variant }) => {
            const styles: Record<string, React.CSSProperties> = {
              primary:   { background: "var(--interactive)", color: "var(--on-accent)", border: "1px solid transparent" },
              secondary: { background: "var(--surface-2)", color: "var(--on-surface)", border: "1px solid var(--border-base)" },
              ghost:     { background: "transparent", color: "var(--on-surface)", border: "1px solid var(--border-base)" },
              danger:    { background: "var(--status-danger)", color: "#fff", border: "1px solid transparent" },
            };
            return (
              <div key={variant} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", minWidth: 80 }}>{label}</span>
                {(["default", "hover", "active", "disabled"] as const).map(state => (
                  <button key={state} disabled={state === "disabled"} style={{
                    ...styles[variant],
                    fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)", fontWeight: "var(--fw-medium)",
                    padding: "6px 14px", borderRadius: "var(--radius-md)", cursor: state === "disabled" ? "not-allowed" : "pointer",
                    opacity: state === "disabled" ? 0.4 : 1,
                    outline: state === "hover" ? `2px solid var(--focus-ring)` : "none",
                    transform: state === "active" ? "scale(0.97)" : "none",
                    transition: "all 140ms var(--ease-out)",
                  }}>{state === "default" ? label : state}</button>
                ))}
              </div>
            );
          })}

          <SubLabel>Icon Buttons</SubLabel>
          <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
            {["⟳", "⊞", "◎", "△", "∎"].map((icon, i) => (
              <button key={i} style={{
                width: 32, height: 32, display: "grid", placeItems: "center",
                background: "var(--surface-2)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-md)", cursor: "pointer", fontSize: 14,
                color: "var(--on-surface-muted)", transition: "all 140ms var(--ease-out)",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--surface-1)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--on-surface)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = ""; (e.currentTarget as HTMLButtonElement).style.color = ""; }}
              >{icon}</button>
            ))}
          </div>

          {/* ── Form Controls ──────────────────────────────────────────── */}
          <SectionTitle id="forms" title="Form Controls" note="Text Input · Checkbox · Select · Slider · Segmented Control" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 40 }}>
            <div>
              <SubLabel>Text Input</SubLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <input
                  type="text" placeholder="Search parts…" value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  style={{
                    width: "100%", padding: "7px 12px", fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)",
                    background: "var(--surface-1)", border: "1px solid var(--border-base)",
                    borderRadius: "var(--radius-md)", color: "var(--on-surface)",
                    outline: "none", transition: "border 140ms ease, box-shadow 140ms ease",
                  }}
                  onFocus={e => { (e.target as HTMLInputElement).style.borderColor = "var(--interactive)"; (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px var(--focus-ring)"; }}
                  onBlur={e => { (e.target as HTMLInputElement).style.borderColor = ""; (e.target as HTMLInputElement).style.boxShadow = ""; }}
                />
                <input disabled placeholder="Disabled input" style={{
                  width: "100%", padding: "7px 12px", fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)",
                  background: "var(--surface-sunken)", border: "1px solid var(--border-base)",
                  borderRadius: "var(--radius-md)", color: "var(--on-surface-dim)", opacity: 0.5, cursor: "not-allowed",
                }} />
              </div>

              <SubLabel>Select / Dropdown</SubLabel>
              <select style={{
                width: "100%", padding: "7px 12px", fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)",
                background: "var(--surface-1)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-md)", color: "var(--on-surface)", cursor: "pointer",
              }}>
                <option>Zone A — Fore Body</option>
                <option>Zone B — Mid Ship</option>
                <option>Zone C — Aft Body</option>
              </select>

              <SubLabel>Range Slider</SubLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <Slider label="Explode" value={sliderVal} onChange={setSliderVal} />
                <Slider label="Section" value={35} onChange={() => {}} />
                <Slider label="Opacity" value={80} onChange={() => {}} />
              </div>
            </div>

            <div>
              <SubLabel>Checkbox + Row</SubLabel>
              <div style={{
                background: "var(--surface-1)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-md)", overflow: "hidden",
              }}>
                {(["Wire Frame", "Ghost Mode", "Section Cut"] as const).map((label, i) => {
                  const key = ["a", "b", "c"][i] as "a" | "b" | "c";
                  return (
                    <div
                      key={label}
                      onClick={() => setCheckStates(s => ({ ...s, [key]: !s[key] }))}
                      style={{
                        display: "flex", alignItems: "center", gap: 10, cursor: "pointer",
                        padding: "8px var(--pad-panel)", borderBottom: i < 2 ? "1px solid var(--border-base)" : "none",
                        background: checkStates[key] ? "var(--interactive-subtle)" : "transparent",
                        transition: "background 80ms ease",
                      }}
                    >
                      <div style={{
                        width: 16, height: 16, borderRadius: "var(--radius-xs)", flexShrink: 0,
                        background: checkStates[key] ? "var(--interactive)" : "var(--surface-sunken)",
                        border: `1px solid ${checkStates[key] ? "var(--interactive)" : "var(--border-strong)"}`,
                        display: "grid", placeItems: "center", transition: "all 140ms var(--ease-out)",
                      }}>
                        {checkStates[key] && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg>}
                      </div>
                      <span style={{ fontSize: "var(--text-sm)", color: checkStates[key] ? "var(--on-surface)" : "var(--on-surface-muted)" }}>
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <SubLabel>Switch Feedback</SubLabel>
              <div style={{
                background: "var(--surface-1)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: 16,
              }}>
                {([
                  ["Unchecked", false, false],
                  ["Hover", false, true],
                  ["Pressed", false, true],
                  ["Checked", true, false],
                ] as const).map(([label, checked, active], i) => (
                  <div key={label} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    minHeight: "var(--row-h)", padding: "0 var(--pad-panel)",
                    borderBottom: i < 3 ? "1px solid var(--border-base)" : "none",
                  }}>
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--on-surface-muted)" }}>{label}</span>
                    <span style={{
                      width: 40, height: 22, padding: 2, borderRadius: "var(--radius-full)",
                      display: "inline-flex", alignItems: "center",
                      background: checked
                        ? "var(--interactive)"
                        : "color-mix(in srgb, var(--surface-sunken) 82%, var(--surface-2))",
                      border: `1px solid ${checked ? "var(--interactive)" : active ? "var(--border-accent)" : "var(--border-strong)"}`,
                      boxShadow: checked
                        ? "0 2px 6px color-mix(in srgb, var(--interactive) 28%, transparent)"
                        : active
                          ? "0 0 0 3px var(--focus-ring), inset 0 1px 2px color-mix(in srgb, var(--on-surface) 12%, transparent)"
                          : "inset 0 1px 2px color-mix(in srgb, var(--on-surface) 10%, transparent)",
                      transform: label === "Pressed" ? "translateY(1px)" : undefined,
                      transition: "all var(--dur-fast) var(--ease-out)",
                    }}>
                      <span style={{
                        width: 16, height: 16, borderRadius: "var(--radius-full)",
                        background: checked ? "var(--on-accent)" : "var(--surface-1)",
                        border: "1px solid color-mix(in srgb, var(--on-surface) 12%, transparent)",
                        boxShadow: "0 1px 2px color-mix(in srgb, var(--on-surface) 20%, transparent)",
                        transform: checked
                          ? "translateX(18px)"
                          : label === "Pressed"
                            ? "translateX(0) scaleX(1.12) scaleY(0.96)"
                            : undefined,
                        transition: "all var(--dur-fast) var(--ease-out)",
                      }} />
                    </span>
                  </div>
                ))}
              </div>

              <SubLabel>Segmented Control</SubLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <SegmentedControl options={["X", "Y", "Z"]} value={sectionAxis} onChange={setSectionAxis} />
                <SegmentedControl options={["Comfortable", "Compact"]} value={density === "comfortable" ? "Comfortable" : "Compact"} onChange={v => setDensity(v === "Comfortable" ? "comfortable" : "compact")} />
              </div>
            </div>
          </div>

          {/* ── Navigation ─────────────────────────────────────────────── */}
          <SectionTitle id="navigation" title="Navigation" note="Tab Bar · Action Bar · Bottom Transport Bar" />

          <SubLabel>Tab Bar</SubLabel>
          <div style={{
            background: "var(--surface-1)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: 24,
          }}>
            <div style={{
              display: "flex", borderBottom: "1px solid var(--border-base)", overflowX: "auto",
            }}>
              {["parttree", "stats", "controls", "visual", "analysis", "simulation"].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  padding: "0 16px", height: "var(--tab-h)", border: "none", cursor: "pointer",
                  fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)", fontWeight: "var(--fw-medium)",
                  background: "transparent", whiteSpace: "nowrap",
                  color: activeTab === tab ? "var(--on-surface)" : "var(--on-surface-muted)",
                  borderBottom: activeTab === tab ? "2px solid var(--interactive)" : "2px solid transparent",
                  transition: "all 140ms var(--ease-out)",
                }}>{tab}</button>
              ))}
            </div>
            <div style={{ padding: 16, fontSize: "var(--text-sm)", color: "var(--on-surface-muted)" }}>
              Active tab: <span style={{ color: "var(--interactive)", fontWeight: "var(--fw-medium)", fontFamily: "var(--font-mono)" }}>{activeTab}</span>
            </div>
          </div>

          <SubLabel>Action Bar</SubLabel>
          <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
            {[
              { label: "Active", on: true },
              { label: "Reset", on: false },
              { label: "Isolate", on: false },
              { label: "Clear", on: false },
              { label: "Sync", on: true },
            ].map(btn => (
              <button key={btn.label} style={{
                padding: "5px 12px", border: "1px solid var(--border-base)", borderRadius: "var(--radius-sm)",
                fontFamily: "var(--font-ui)", fontSize: "var(--text-xs)", fontWeight: "var(--fw-medium)", cursor: "pointer",
                background: btn.on ? "var(--interactive)" : "var(--surface-2)",
                color: btn.on ? "var(--on-accent)" : "var(--on-surface-muted)",
                transition: "all 140ms var(--ease-out)",
              }}>{btn.label}</button>
            ))}
          </div>

          <SubLabel>Bottom Transport Bar</SubLabel>
          <div style={{
            background: "var(--surface-1)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-lg)", padding: "12px 16px",
            display: "flex", alignItems: "center", gap: 12, marginBottom: 40,
          }}>
            {["⟪", "⟨", "▶", "⟩", "⟫"].map((icon, i) => (
              <button key={i} style={{
                width: 28, height: 28, borderRadius: "var(--radius-sm)", border: "1px solid var(--border-base)",
                background: i === 2 ? "var(--interactive)" : "var(--surface-2)", cursor: "pointer",
                fontSize: i === 2 ? 12 : 10, color: i === 2 ? "var(--on-accent)" : "var(--on-surface-muted)",
                display: "grid", placeItems: "center",
              }}>{icon}</button>
            ))}
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
              <input type="range" min={0} max={100} defaultValue={30} style={{ flex: 1, accentColor: "var(--interactive)" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", minWidth: 40 }}>D+12</span>
            </div>
            <div style={{
              padding: "4px 10px", background: "var(--surface-2)", borderRadius: "var(--radius-sm)",
              fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)",
            }}>1×</div>
          </div>

          {/* ── Display ────────────────────────────────────────────────── */}
          <SectionTitle id="display" title="Display" note="Stat Row · Badge · Progress · Divider · Tooltip" />

          <SubLabel>Badges</SubLabel>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            <Badge>Default</Badge>
            <Badge variant="ok">Success</Badge>
            <Badge variant="warn">Warning</Badge>
            <Badge variant="danger">Error</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="cat1">LOD 0</Badge>
            <Badge variant="cat2">LOD 1</Badge>
            <Badge variant="cat3">LOD 2</Badge>
            <Badge variant="cat4">LOD 3</Badge>
          </div>

          <SubLabel>Stat Row</SubLabel>
          <div style={{
            background: "var(--surface-1)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-md)", overflow: "hidden", marginBottom: 24,
          }}>
            <StatRow label="Frame Rate" value="59.4" unit="fps" status="ok" />
            <StatRow label="Heap Memory" value="1,247" unit="MB" status="warn" />
            <StatRow label="Triangles" value="12,844,032" status="ok" />
            <StatRow label="Draw Calls" value="3,712" />
            <StatRow label="Mesh Count" value="8,940" />
          </div>

          <SubLabel>Progress Bars</SubLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginBottom: 6 }}>
                <span>Model Index</span><span style={{ fontFamily: "var(--font-mono)" }}>78%</span>
              </div>
              <ProgressBar value={78} color="var(--interactive)" />
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginBottom: 6 }}>
                <span>Heap Memory</span><span style={{ fontFamily: "var(--font-mono)" }}>82%</span>
              </div>
              <ProgressBar value={82} color="var(--status-warn)" />
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginBottom: 6 }}>
                <span>Block Progress</span><span style={{ fontFamily: "var(--font-mono)" }}>100%</span>
              </div>
              <ProgressBar value={100} color="var(--status-ok)" />
            </div>
          </div>

          {/* ── Tree ───────────────────────────────────────────────────── */}
          <SectionTitle id="tree" title="Tree / Part Explorer" note="3-level virtual tree. Block → Type → Part. Hover, selected, expanded states." />
          <div style={{
            background: "var(--surface-1)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-lg)", overflow: "hidden", marginBottom: 40,
            fontFamily: "var(--font-ui)",
          }}>
            <div style={{
              padding: "8px 12px", borderBottom: "1px solid var(--border-base)",
              display: "flex", alignItems: "center", gap: 8,
            }}>
              <input type="text" placeholder="Search parts…" style={{
                flex: 1, padding: "5px 10px", fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)",
                background: "var(--surface-sunken)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-sm)", color: "var(--on-surface)", outline: "none",
              }} />
              <Badge>12,840</Badge>
            </div>
            <TreeRow level={0} icon="▣" label="Block Assembly" count={3712} expanded={true} />
            <TreeRow level={1} icon="◈" label="FORE BODY" count={1204} expanded={true} />
            <TreeRow level={2} label="FB-101-PLATE" selected={true} />
            <TreeRow level={2} label="FB-102-PLATE" />
            <TreeRow level={2} label="FB-103-STIFF" />
            <TreeRow level={1} icon="◈" label="MID SHIP" count={1508} />
            <TreeRow level={1} icon="◈" label="AFT BODY" count={1000} />
          </div>

          {/* ── Overlays ───────────────────────────────────────────────── */}
          <SectionTitle id="overlays" title="Overlays / Feedback" note="Toast · Loading · Dialog · Drop Zone · Highlight" />

          <SubLabel>Toast Messages</SubLabel>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 24 }}>
            <Toast message="Part copied to clipboard" variant="default" />
            <Toast message="Model loaded successfully" variant="ok" />
            <Toast message="Memory usage is high" variant="warn" />
            <Toast message="Render error occurred" variant="danger" />
          </div>

          <SubLabel>Loading State</SubLabel>
          <div style={{
            position: "relative", overflow: "hidden",
            background: "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--interactive) 12%, transparent) 0, transparent 36%), var(--surface-base)",
            border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-lg)", padding: 32, display: "grid",
            placeItems: "center", marginBottom: 40, minHeight: 260,
          }}>
            <div style={{
              position: "absolute", inset: 0, opacity: 0.45,
              backgroundImage: "linear-gradient(var(--border-base) 1px, transparent 1px), linear-gradient(90deg, var(--border-base) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
              maskImage: "radial-gradient(circle at 50% 42%, black 0, transparent 72%)",
            }} aria-hidden />
            <div style={{
              position: "relative", width: "min(440px, 100%)", padding: 24,
              border: "1px solid var(--border-base)", borderRadius: "var(--radius-lg)",
              background: "var(--surface-overlay)", boxShadow: "var(--elev-3)",
              backdropFilter: "blur(14px)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: "var(--radius-md)",
                  display: "grid", placeItems: "center",
                  background: "var(--interactive-subtle)",
                  border: "1px solid var(--border-accent)",
                  color: "var(--interactive)", fontWeight: "var(--fw-semibold)",
                  fontSize: "var(--text-lg)",
                }}>K</div>
                <div>
                  <div style={{ fontSize: "var(--text-2xl)", lineHeight: "var(--lh-tight)", fontWeight: "var(--fw-semibold)" }}>Keelbase</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginTop: 2 }}>3D Model Viewer</div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 18, fontSize: "var(--text-sm)", color: "var(--on-surface-muted)" }}>
                <span>Streaming model... 2,418 / 3,712</span>
                <code style={{ fontFamily: "var(--font-mono)", color: "var(--on-surface)", fontWeight: "var(--fw-semibold)" }}>65%</code>
              </div>
              <div style={{ marginTop: 14 }}>
                <ProgressBar value={65} color="var(--interactive)" />
              </div>
            </div>
          </div>

          {/* ── Icons & Controls ───────────────────────────────────────── */}
          <SectionTitle id="icons" title="Icons & Controls"
            note="72개 픽셀 퍼펙트 SVG 아이콘 · 1.5px stroke · 카테고리별 색상 코딩 · 클릭하여 active 토글" />

          <SubLabel>Size Variants & States</SubLabel>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginBottom: 32,
            padding: "20px 24px", background: "var(--surface-1)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-lg)", boxShadow: "var(--elev-1)" }}>
            {[{ s: 32, l: "32 xs" }, { s: 36, l: "36 sm" }, { s: 44, l: "44 md" }, { s: 52, l: "52 lg" }].map(({ s, l }) => (
              <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <IconBtn icon={ICONS[0].el} label={l} cat="View" size={s} />
              </div>
            ))}
            <div style={{ marginLeft: 16, padding: "0 20px", borderLeft: "1px solid var(--border-base)" }}>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)", marginBottom: 10, fontWeight: "var(--fw-semibold)", textTransform: "uppercase", letterSpacing: "0.07em" }}>States</div>
              <div style={{ display: "flex", gap: 10 }}>
                <IconBtn icon={ICONS[0].el} label="Default"  cat="View" size={44} />
                <IconBtn icon={ICONS[0].el} label="Active"   cat="View" size={44} active />
                <IconBtn icon={ICONS[0].el} label="Disabled" cat="View" size={44} disabled />
              </div>
            </div>
          </div>

          {(Object.keys(CAT_COLOR) as IconCat[]).map(cat => {
            const catIcons = ICONS_ALL.filter(i => i.cat === cat);
            return (
              <div key={cat} style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: CAT_COLOR[cat], boxShadow: `0 0 6px ${CAT_COLOR[cat]}80` }} />
                  <span style={{ fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", color: "var(--on-surface-dim)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{cat}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--on-surface-dim)" }}>{catIcons.length}</span>
                </div>
                <IconToolbar icons={ICONS_ALL} cat={cat} />
              </div>
            );
          })}

          <SubLabel>Toolbar 조합 예시</SubLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 2, padding: "6px 10px",
              background: "var(--surface-1)", border: "1px solid var(--border-base)",
              borderRadius: "var(--radius-lg)", boxShadow: "var(--elev-2)", flexWrap: "wrap" }}>
              {["select","orbit","pan","zoomIn","zoomFit","home"].map(id => {
                const icon = ICONS.find(i => i.id === id)!;
                return <IconBtn key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={36} />;
              })}
              <div style={{ width: 1, height: 28, background: "var(--border-base)", margin: "0 4px" }} />
              {["solid","wireframe","xray","section"].map((id, idx) => {
                const icon = ICONS.find(i => i.id === id)!;
                return <IconBtn key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={36} active={idx === 0} />;
              })}
              <div style={{ width: 1, height: 28, background: "var(--border-base)", margin: "0 4px" }} />
              {["distance","angle","ruler"].map(id => {
                const icon = ICONS.find(i => i.id === id)!;
                return <IconBtn key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={36} />;
              })}
              <div style={{ width: 1, height: 28, background: "var(--border-base)", margin: "0 4px" }} />
              {["explode","sectionX","sectionY","sectionZ"].map(id => {
                const icon = ICONS.find(i => i.id === id)!;
                return <IconBtn key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={36} />;
              })}
              <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
                {["snapshot","settings","more"].map(id => {
                  const icon = ICONS.find(i => i.id === id)!;
                  return <IconBtn key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={36} />;
                })}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "6px 12px",
              background: "var(--surface-1)", border: "1px solid var(--border-base)",
              borderRadius: "var(--radius-lg)", boxShadow: "var(--elev-1)" }}>
              {["rewind","skipPrev","play","skipNext","fastFwd","stop"].map((id, idx) => {
                const icon = ICONS.find(i => i.id === id)!;
                return <IconBtn key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={36} active={idx === 2} />;
              })}
              <div style={{ flex: 1, margin: "0 8px" }}>
                <input type="range" min={0} max={100} defaultValue={30} style={{ width: "100%", accentColor: "var(--interactive)" }} />
              </div>
              <div style={{ padding: "4px 10px", background: "var(--surface-2)", borderRadius: "var(--radius-sm)", fontSize: "var(--text-xs)", fontFamily: "var(--font-mono)", color: "var(--on-surface-muted)" }}>D+18</div>
              <IconBtn icon={ICONS.find(i => i.id === "speed")!.el} label="1×" cat="Playback" size={36} />
            </div>
          </div>

          {/* ── Data Viz ───────────────────────────────────────────────── */}
          <SectionTitle id="dataviz" title="Data Visualization" note="LOD Distribution · Heatmap Legend · KPI Gauge · Gantt · Class Badges" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
            <div style={{
              background: "var(--surface-1)", border: "1px solid var(--border-base)",
              borderRadius: "var(--radius-lg)", padding: 20,
            }}>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", color: "var(--on-surface-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
                LOD Distribution
              </div>
              <LODBar l0={22} l1={38} l2={28} l3={12} />
            </div>
            <div style={{
              background: "var(--surface-1)", border: "1px solid var(--border-base)",
              borderRadius: "var(--radius-lg)", padding: 20,
            }}>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", color: "var(--on-surface-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
                Heatmap Legend
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <HeatmapLegend label="Weight Distribution" min="0 kg" max="24,800 kg" />
                <HeatmapLegend label="Block Progress" min="0%" max="100%" />
              </div>
            </div>
          </div>

          <SubLabel>KPI Gauges — EVM Dashboard</SubLabel>
          <div style={{
            background: "var(--surface-1)", border: "1px solid var(--border-base)",
            borderRadius: "var(--radius-lg)", padding: "24px 32px",
            display: "flex", gap: 40, justifyContent: "center", marginBottom: 24,
          }}>
            <KPIGauge label="SPI" value={0.94} target={1.0} unit="sched" />
            <KPIGauge label="CPI" value={1.08} target={1.0} unit="cost" />
            <KPIGauge label="Progress" value={0.67} target={1.0} unit="" />
            <KPIGauge label="Quality" value={0.52} target={1.0} unit="score" />
          </div>

          <SubLabel>Class Tags / Category Badges</SubLabel>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
            {[
              { label: "PLATE", color: "var(--viz-1)" }, { label: "STIFF", color: "var(--viz-2)" },
              { label: "BRACKET", color: "var(--viz-3)" }, { label: "PIPE", color: "var(--viz-4)" },
              { label: "EQUIP", color: "var(--viz-5)" }, { label: "OUTFITTING", color: "var(--viz-6)" },
              { label: "STRUCTURAL", color: "var(--viz-7)" }, { label: "WELD", color: "var(--viz-8)" },
            ].map(c => (
              <span key={c.label} style={{
                display: "inline-flex", padding: "3px 10px", borderRadius: "var(--radius-full)",
                fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", letterSpacing: "0.04em",
                background: `${c.color}20`, color: c.color, border: `1px solid ${c.color}40`,
              }}>{c.label}</span>
            ))}
          </div>

          {/* ── Panel Mockup ───────────────────────────────────────────── */}
          <SectionTitle id="panel" title="Panel Mockup" note="좌측 패널 전체 조합 — 실제 Viewer 레이아웃 시뮬레이션" />

          <div style={{
            display: "grid", gridTemplateColumns: "220px 1fr", gap: 0,
            border: "1px solid var(--border-base)", borderRadius: "var(--radius-xl)",
            overflow: "hidden", background: "var(--surface-base)", height: 500,
          }}>
            {/* Left Panel */}
            <div style={{
              background: "var(--surface-1)", borderRight: "1px solid var(--border-base)",
              display: "flex", flexDirection: "column",
            }}>
              {/* Panel Header */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "8px 12px", borderBottom: "1px solid var(--border-base)",
                background: "var(--surface-1)",
              }}>
                <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)" }}>Part Explorer</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--status-ok)" }}>59 fps</span>
                  <div style={{
                    width: 6, height: 6, borderRadius: "50%", background: "var(--status-ok)",
                    animation: "pulse 2s infinite",
                  }} />
                </div>
              </div>
              <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>

              {/* Search */}
              <div style={{ padding: "8px 8px 0" }}>
                <input type="text" placeholder="⌕  Search…" style={{
                  width: "100%", padding: "5px 10px", fontFamily: "var(--font-ui)", fontSize: "var(--text-sm)",
                  background: "var(--surface-sunken)", border: "1px solid var(--border-base)",
                  borderRadius: "var(--radius-sm)", color: "var(--on-surface)", outline: "none",
                  boxSizing: "border-box",
                }} />
              </div>

              {/* Tree */}
              <div style={{ flex: 1, overflowY: "auto", paddingTop: 4 }}>
                <TreeRow level={0} icon="▣" label="Block Assembly" count={3712} expanded={true} />
                <TreeRow level={1} icon="◈" label="FORE BODY" count={1204} expanded={true} />
                <TreeRow level={2} label="FB-101-PLATE" selected={true} />
                <TreeRow level={2} label="FB-102-PLATE" />
                <TreeRow level={2} label="FB-103-STIFF" />
                <TreeRow level={2} label="FB-104-BRACKET" />
                <TreeRow level={1} icon="◈" label="MID SHIP" count={1508} />
                <TreeRow level={1} icon="◈" label="AFT BODY" count={1000} />
              </div>

              {/* Stats */}
              <div style={{ borderTop: "1px solid var(--border-base)" }}>
                <StatRow label="FPS" value="59.4" unit="fps" status="ok" />
                <StatRow label="Triangles" value="12.8M" />
                <StatRow label="Heap" value="1.24" unit="GB" status="warn" />
              </div>
            </div>

            {/* Viewport placeholder */}
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              background: `
                radial-gradient(ellipse 76% 64% at 50% 40%,
                  color-mix(in srgb, var(--surface-base) 38%, var(--surface-sunken)) 0%,
                  color-mix(in srgb, var(--surface-base) 70%, var(--surface-sunken)) 44%,
                  var(--surface-base) 74%,
                  color-mix(in srgb, var(--surface-base) 90%, var(--surface-sunken)) 100%)
              `,
              position: "relative", overflow: "hidden",
            }}>
              {/* Grid */}
              <div style={{
                position: "absolute", inset: 0, opacity: 0.15,
                backgroundImage: "linear-gradient(var(--border-base) 1px, transparent 1px), linear-gradient(90deg, var(--border-base) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }} />
              {/* Ship silhouette */}
              <svg width="280" height="120" viewBox="0 0 280 120" style={{ opacity: 0.35 }}>
                <ellipse cx="140" cy="70" rx="120" ry="30" fill="none" stroke="var(--brand-300)" strokeWidth="1.5" />
                <rect x="80" y="30" width="120" height="40" rx="4" fill="none" stroke="var(--brand-300)" strokeWidth="1" />
                <line x1="20" y1="70" x2="260" y2="70" stroke="var(--brand-400)" strokeWidth="0.75" strokeDasharray="4 3" />
              </svg>
              <span style={{ color: "var(--on-surface-dim)", fontSize: "var(--text-sm)", marginTop: 12 }}>
                3D Viewport
              </span>
              {/* ViewCube placeholder */}
              <div style={{
                position: "absolute", top: 12, right: 12, width: 56, height: 56,
                background: "var(--surface-overlay)", backdropFilter: "blur(8px)",
                border: "1px solid var(--border-base)", borderRadius: "var(--radius-md)",
                display: "grid", placeItems: "center", fontSize: "var(--text-xs)",
                color: "var(--on-surface-muted)", fontWeight: "var(--fw-semibold)",
              }}>TOP</div>
              {/* Selection info */}
              <div style={{
                position: "absolute", bottom: 12, right: 12,
                background: "var(--surface-overlay)", backdropFilter: "blur(8px)",
                border: "1px solid var(--border-base)", borderRadius: "var(--radius-md)",
                padding: "10px 14px", minWidth: 160,
                boxShadow: "var(--elev-2)",
              }}>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-muted)", marginBottom: 6, fontWeight: "var(--fw-semibold)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Selection</div>
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-medium)", marginBottom: 4 }}>FB-101-PLATE</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)" }}>
                    <span style={{ color: "var(--on-surface-muted)" }}>Material</span>
                    <span style={{ fontFamily: "var(--font-mono)" }}>SS400</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)" }}>
                    <span style={{ color: "var(--on-surface-muted)" }}>Weight</span>
                    <span style={{ fontFamily: "var(--font-mono)" }}>3,240 kg</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)" }}>
                    <span style={{ color: "var(--on-surface-muted)" }}>Class</span>
                    <Badge variant="cat1">PLATE</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── React Viewer Shell ─────────────────────────────────────── */}
          <SectionTitle id="shell" title="React Viewer Shell" note="실제 React viewer shell 기준 — toolbar · side panel · loading · selection · view cube" />

          <div style={{
            position: "relative", height: 420, overflow: "hidden",
            border: "1px solid var(--border-base)", borderRadius: "var(--radius-xl)",
            background: `
              radial-gradient(ellipse 76% 64% at 50% 40%,
                color-mix(in srgb, var(--surface-base) 38%, var(--surface-sunken)) 0%,
                color-mix(in srgb, var(--surface-base) 70%, var(--surface-sunken)) 44%,
                var(--surface-base) 74%,
                color-mix(in srgb, var(--surface-base) 90%, var(--surface-sunken)) 100%)
            `,
            marginBottom: 40,
          }}>
            <div style={{
              position: "absolute", inset: 0, opacity: 0.15,
              backgroundImage: "linear-gradient(var(--border-base) 1px, transparent 1px), linear-gradient(90deg, var(--border-base) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }} />

            <div style={{
              position: "absolute", left: "50%", top: 10, transform: "translateX(-50%)",
              display: "flex", alignItems: "center", gap: 2, padding: "6px 8px",
              background: "var(--surface-overlay)", backdropFilter: "blur(10px)",
              border: "1px solid var(--border-base)", borderRadius: "var(--radius-lg)",
              boxShadow: "var(--elev-2)",
            }}>
              {["home","zoomFit","edge","bg","ortho","lod","refine","voxel","freeze","flip","hullTransparent","hullHide"].map((id, idx) => {
                const icon = ICONS.find(i => i.id === id) || ICONS[idx % ICONS.length];
                const active = ["edge", "lod"].includes(id);
                return (
                  <div key={id} style={{ display: "flex", alignItems: "center", gap: 2 }}>
                    {[2, 5, 10].includes(idx) && <div style={{ width: 1, height: 28, background: "var(--border-base)", margin: "0 4px" }} />}
                    <ShellIconButton icon={icon.el} label={icon.label} cat={icon.cat} size={32} active={active} />
                  </div>
                );
              })}
            </div>

            <div style={{
              position: "absolute", left: 0, top: 0, bottom: 0, width: 252,
              display: "flex", flexDirection: "column", background: "var(--surface-1)",
              borderRight: "1px solid var(--border-base)", boxShadow: "var(--elev-2)",
            }}>
              <div style={{
                minHeight: 44, display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "0 12px", borderBottom: "1px solid var(--border-base)",
              }}>
                <div>
                  <div style={{ fontSize: "var(--text-lg)", fontWeight: "var(--fw-semibold)", lineHeight: "var(--lh-tight)" }}>Part Tree</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--on-surface-dim)" }}>v3.0b20260626</div>
                </div>
                <Badge variant="ok">59 fps</Badge>
              </div>
              <div style={{ padding: 8, display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 2 }}>
                {["tree","speed","settings","eye","section","timeline"].map((id, idx) => {
                  const icon = ICONS.find(i => i.id === id) || ICONS[idx];
                  return <ShellIconButton key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={30} active={idx === 0} />;
                })}
              </div>
              <div style={{
                padding: 8, display: "flex", flexDirection: "column", gap: 8,
                borderBottom: "1px solid var(--border-base)",
              }}>
                <input type="text" placeholder="Search parts..." style={{
                  width: "100%", height: 28, padding: "0 8px", fontFamily: "var(--font-ui)",
                  fontSize: "var(--text-sm)", background: "var(--surface-sunken)",
                  border: "1px solid var(--border-base)", borderRadius: "var(--radius-sm)",
                  color: "var(--on-surface)", outline: "none", boxSizing: "border-box",
                }} />
                <div style={{ display: "flex", alignItems: "center", gap: 2, minHeight: 28 }}>
                  {["list","reset","cube3d","isolate","trash","link"].map((id, idx) => {
                    const icon = ICONS.find(i => i.id === id) || ICONS[idx];
                    return <ShellIconButton key={id} icon={icon.el} label={icon.label} cat={icon.cat} size={28} active={idx === 0} />;
                  })}
                </div>
              </div>
              <div style={{
                minHeight: 20, display: "flex", alignItems: "center", padding: "0 12px",
                fontSize: 10, fontWeight: "var(--fw-semibold)", letterSpacing: "0.08em",
                textTransform: "uppercase", color: "var(--interactive)",
              }}>
                Model Explorer
              </div>
              <div style={{
                minHeight: "var(--row-h)", display: "flex", alignItems: "center", padding: "0 12px",
                borderBottom: "1px solid var(--border-base)", color: "var(--interactive)",
                fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}>
                414 Blocks · 329,988 Parts
              </div>
              <div style={{ flex: 1, overflow: "hidden" }}>
                <TreeRow level={0} icon="▣" label="Block Assembly" count={3712} expanded={true} />
                <TreeRow level={1} icon="◈" label="FORE BODY" count={1204} expanded={true} />
                <TreeRow level={2} label="FB-101-PLATE" selected={true} />
                <TreeRow level={2} label="FB-102-PLATE" />
                <TreeRow level={1} icon="◈" label="MID SHIP" count={1508} />
              </div>
              <div style={{ borderTop: "1px solid var(--border-base)" }}>
                <StatRow label="Triangles" value="12.8M" />
                <StatRow label="Heap" value="1.24" unit="GB" status="warn" />
              </div>
            </div>

            <div style={{
              position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -42%)",
              width: 320, padding: "24px 28px", textAlign: "center",
              background: "var(--surface-overlay)", backdropFilter: "blur(10px)",
              border: "1px solid var(--border-base)", borderRadius: "var(--radius-lg)",
              boxShadow: "var(--elev-2)",
            }}>
              <div style={{ fontSize: "var(--text-2xl)", fontWeight: "var(--fw-semibold)", color: "var(--on-surface)", letterSpacing: 0 }}>Keelbase</div>
              <div style={{ marginTop: 8, fontSize: "var(--text-sm)", color: "var(--on-surface-muted)", fontFamily: "var(--font-mono)" }}>
                Streaming model... 2,418 / 3,712
              </div>
              <div style={{ margin: "16px auto 0", width: 220 }}>
                <ProgressBar value={65} />
              </div>
            </div>

            <div style={{
              position: "absolute", right: 12, top: 64, width: 76, height: 76,
              display: "grid", placeItems: "center", background: "var(--surface-overlay)",
              backdropFilter: "blur(10px)", border: "1px solid var(--border-base)",
              borderRadius: "var(--radius-md)", boxShadow: "var(--elev-2)",
              color: "var(--on-surface-muted)", fontSize: "var(--text-xs)",
              fontWeight: "var(--fw-semibold)",
            }}>TOP</div>

            <div style={{
              position: "absolute", right: 12, bottom: 12, minWidth: 210,
              background: "var(--surface-overlay)", backdropFilter: "blur(10px)",
              border: "1px solid var(--border-base)", borderRadius: "var(--radius-md)",
              padding: "12px 14px", boxShadow: "var(--elev-2)",
            }}>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--on-surface-dim)", fontWeight: "var(--fw-semibold)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                Selection
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--fw-semibold)" }}>FB-101-PLATE</span>
                <Badge variant="cat1">PLATE</Badge>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {[
                  ["Tile", "FORE-A-011"],
                  ["LOD", "1"],
                  ["Triangles", "42,880"],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: "var(--text-xs)" }}>
                    <span style={{ color: "var(--on-surface-muted)" }}>{label}</span>
                    <span style={{ fontFamily: "var(--font-mono)" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SectionTitle id="login" title="Login Entry" note="Keelbase 첫 진입 화면 · 인증 폼 · Viewer launcher" />
          <div style={{
            display: "grid", gridTemplateColumns: "minmax(0,1fr) 360px", gap: 32,
            minHeight: 520, padding: 32, overflow: "hidden",
            background: "radial-gradient(circle at 24% 20%, color-mix(in srgb, var(--interactive) 12%, transparent), transparent 30%), var(--surface-base)",
            border: "1px solid var(--border-base)", borderRadius: "var(--radius-md)",
            boxShadow: "var(--elev-1)", position: "relative", marginTop: 24,
          }}>
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.34,
              backgroundImage: "linear-gradient(var(--border-base) 1px, transparent 1px), linear-gradient(90deg, var(--border-base) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(circle at 50% 50%, black 0, transparent 72%)",
            }} />
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 36, justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: "var(--radius-md)", display: "grid", placeItems: "center",
                  background: "var(--interactive-subtle)", border: "1px solid var(--border-accent)",
                  color: "var(--interactive)", fontSize: "var(--text-lg)", fontWeight: "var(--fw-semibold)",
                }}>K</div>
                <div>
                  <div style={{ fontSize: "var(--text-4xl)", fontWeight: "var(--fw-semibold)", lineHeight: 1.04, letterSpacing: 0 }}>Keelbase</div>
                  <div style={{ color: "var(--on-surface-muted)", fontSize: "var(--text-sm)", marginTop: 6 }}>3D Model Viewer</div>
                </div>
              </div>
              <div style={{
                maxWidth: 560, minHeight: 280, background: "var(--surface-overlay)", border: "1px solid var(--border-base)",
                borderRadius: "var(--radius-md)", boxShadow: "var(--elev-3)", overflow: "hidden",
              }}>
                <div style={{ height: 48, borderBottom: "1px solid var(--border-base)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px" }}>
                  <span style={{ color: "var(--on-surface-muted)", fontSize: "var(--text-sm)" }}>Yard Model</span>
                  <Badge variant="ok">Ready</Badge>
                </div>
                <div style={{
                  height: 178, position: "relative", overflow: "hidden",
                  background: "radial-gradient(ellipse at 50% 50%, color-mix(in srgb, var(--interactive) 12%, transparent), transparent 56%), var(--surface-sunken)",
                }}>
                  <div style={{
                    position: "absolute", left: "18%", right: "14%", top: "45%", height: 54,
                    borderRadius: "999px 20px 20px 999px",
                    background: "linear-gradient(90deg, color-mix(in srgb, var(--interactive) 45%, var(--surface-2)), var(--surface-2))",
                    border: "1px solid color-mix(in srgb, var(--interactive) 50%, var(--border-base))",
                    transform: "rotate(-13deg)",
                  }} />
                  <div style={{
                    position: "absolute", left: "30%", top: "28%", width: 82, height: 46,
                    borderRadius: "var(--radius-sm)", background: "var(--surface-1)",
                    border: "1px solid var(--border-base)", transform: "rotate(-13deg)",
                  }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", borderTop: "1px solid var(--border-base)" }}>
                  {[
                    ["414", "Blocks"],
                    ["329k", "Parts"],
                    ["60 fps", "Target"],
                  ].map(([value, label], idx) => (
                    <div key={label} style={{ padding: "14px 18px", borderLeft: idx ? "1px solid var(--border-base)" : undefined }}>
                      <div style={{ fontFamily: "var(--font-mono)", fontWeight: "var(--fw-semibold)" }}>{value}</div>
                      <div style={{ color: "var(--on-surface-muted)", fontSize: "var(--text-xs)", marginTop: 4 }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{
              position: "relative", alignSelf: "center", padding: 24,
              background: "var(--surface-overlay)", border: "1px solid var(--border-base)",
              borderRadius: "var(--radius-md)", boxShadow: "var(--elev-3)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}>
                <div>
                  <div style={{ color: "var(--interactive)", fontSize: "var(--text-xs)", fontWeight: "var(--fw-semibold)", textTransform: "uppercase", letterSpacing: 0, marginBottom: 8 }}>Secure Workspace</div>
                  <div style={{ fontSize: "var(--text-2xl)", fontWeight: "var(--fw-semibold)", lineHeight: "var(--lh-tight)", letterSpacing: 0 }}>Sign in to Keelbase</div>
                </div>
                <ShellIconButton icon={(ICONS.find(i => i.id === "dark") || ICONS[0]).el} label="Theme" cat="View" size={34} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
                {[
                  ["Workspace", "Cadwin"],
                  ["User ID", "name@cadwin.co.kr"],
                  ["Password", "Password"],
                ].map(([label, placeholder], idx) => (
                  <label key={label} style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    <span style={{ color: "var(--on-surface-muted)", fontSize: "var(--text-xs)", fontWeight: "var(--fw-medium)" }}>{label}</span>
                    <input type={idx === 2 ? "password" : "text"} placeholder={placeholder} defaultValue={idx === 0 ? placeholder : undefined} style={{
                      height: 40, borderRadius: "var(--radius-sm)", border: "1px solid var(--border-base)",
                      background: "var(--surface-sunken)", color: "var(--on-surface)", padding: "0 12px",
                      outline: "none", fontFamily: "var(--font-ui)",
                    }} />
                  </label>
                ))}
                <button style={{
                  height: 42, borderRadius: "var(--radius-sm)", border: "1px solid var(--interactive)",
                  background: "var(--interactive)", color: "var(--on-accent)", fontWeight: "var(--fw-semibold)",
                  marginTop: 6,
                }}>Sign In</button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{
            marginTop: 64, paddingTop: 24, borderTop: "1px solid var(--border-base)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div style={{ fontSize: "var(--text-sm)", color: "var(--on-surface-muted)" }}>
              keelbase Design Guide · v1.0 · Phase 0 완료
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Badge variant="ok">WCAG AA</Badge>
              <Badge>100% Token Coverage</Badge>
              <Badge variant="info">Dark/Light Parity</Badge>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
