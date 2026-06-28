# keelbase Design Guide — UI 개발 기준 (AI · 개발자 필독)

> **이 폴더(`designGuide/`)는 keelbase 모든 UI/프론트엔드 작업의 단일 기준(SSOT)이다.**
> UI를 만들기 전에 반드시 이 가이드를 확인하고, 여기 있는 컴포넌트·토큰을 사용한다.

## 0. 무엇인가
- **실행 가능한 디자인 시스템 styleguide** — React + shadcn 컴포넌트 + 시맨틱 토큰 + 뷰어 도메인 위젯 + 아이콘 풀(~334개).
- Figma "Viewer DS v1.0" 기반. **light/dark · cozy/compact** 지원.
- 목적: keelbase 제품군 UI의 **일관성·재사용·확장성**. 새 UI는 여기서 출발한다.

## 0.1 기술 스택 (프레임워크 — 명시) ★
- **표준 프레임워크: React + TypeScript + Vite + shadcn(Radix) + Tailwind 토큰.** 신규 UI 컴포넌트는 이 스택으로 작성한다.
- **현재 뷰어(`apps/viewer`)는 바닐라(classic-script)이나, React 기반으로 전환 + 레이어 분리 예정이다.** 따라서 전환 전에 개발하는 UI 컴포넌트도 **React 기반으로 구현**해 전환에 대비한다. (바닐라로 새로 만들지 말 것)
- **디자인 토큰(`theme.css`)은 프레임워크 무관(CSS 변수)** — 전환 전 바닐라 코드에도 즉시 적용한다.

## 1. ★ 철칙 — UI 만들 때 (AI/개발자 공통, 순서 엄수)
1. **확인 (Check)** — 이 가이드를 먼저 본다. 실행해서(§2) 보거나 §3 인벤토리를 참조해, 만들려는 UI에 해당하는 컴포넌트/패턴이 **이미 있는지** 찾는다.
2. **재사용 (Reuse)** — 있으면 `src/app/components/ui/`의 **기존 컴포넌트 + `src/styles/theme.css`의 토큰**을 그대로 쓴다. 색·간격·라운드·그림자를 **하드코딩하지 않는다(토큰만)**.
3. **생성 (Create)** — 없으면 §4 규칙대로 **새 컴포넌트를 만들고, 가이드(App.tsx)에 데모를 등록**한다.
4. **검증 (Verify)** — 가이드 페이지를 띄워(§2) **light/dark 둘 다** 정상인지 확인한다.

> 한 줄: **"있으면 쓰고, 없으면 만들어 가이드에 추가하고, 띄워서 확인한다."**

## 2. 실행 방법
```bash
cd designGuide
pnpm install
pnpm dev
# → http://localhost:5300
```
> 호스트/포트는 `vite.config.ts`의 `server`(127.0.0.1:5300)로 고정 — 별도 플래그 불필요, Windows 예약 포트(5173) 회피.

좌측 네비로 섹션 이동, 상단 **dark/light · cozy/compact** 토글로 모든 상태를 확인한다.

## 3. 인벤토리 (이미 있는 것 — 먼저 여기서 찾는다)

### 3.1 섹션 (좌측 네비)
Overview · Color · Typography · Spacing · Elevation & Radius · Motion · Buttons · Form Controls · Navigation · Display · **Tree / Explorer** · Overlays · **Icons & Controls** · **Data Viz** · **Panel Mockup**

### 3.2 재사용 컴포넌트 (`src/app/components/ui/`, shadcn ~48종)
Button · Badge · Card · Input · Textarea · Label · Checkbox · RadioGroup · Switch · Slider · Select · Tabs · Progress · Tooltip · Dialog · AlertDialog · Drawer · Sheet · Popover · DropdownMenu · ContextMenu · Menubar · NavigationMenu · Accordion · Collapsible · Table · Pagination · Avatar · Separator · ScrollArea · Skeleton · Toggle · ToggleGroup · Sonner(toast) · Calendar · Carousel · Chart · Command · Breadcrumb · HoverCard · InputOTP · AspectRatio · Resizable · Sidebar · Form …
→ 전체 목록은 `src/app/components/ui/` 폴더 그대로.

### 3.3 도메인 위젯 (뷰어 전용, `src/app/App.tsx`)
LODBar(LOD 범례) · HeatmapLegend · TreeRow(Part Explorer) · KPIGauge(EVM) · SegmentedControl · StatRow · ProgressBar · Toast · MotionRow · Swatch · TokenPill 등. (Tree / Data Viz / Panel 섹션에서 사용)

### 3.4 아이콘 풀 (~334개, "Icons & Controls")
CAD/CAM/CAE/Ship 카테고리별(View·Display·Selection·Measure·Modeling·Assembly·Ship·Production…). `IconBtn`/`IconToolbar`로 렌더 — `currentColor` + 토큰이라 **light/dark 자동**. 데이터는 `src/app/iconData.tsx`.

### 3.5 디자인 토큰 (`src/styles/theme.css`) — 항상 토큰을 쓴다
| 종류 | 예 |
|------|----|
| 색(표면) | `--surface-base/-1/-2/-sunken` |
| 색(전경) | `--on-surface/-muted/-dim` |
| 색(강조/상태) | `--interactive/-subtle`, `--border-base`, `--destructive/--ok/--warn` |
| 형태 | `--radius-xs..full`, `--elev-0..3` |
| 타이포 | `--text-xs..2xl`, `--font-ui/-mono`, `--fw-*` |
| 모션 | `--dur-*`, `--ease-*` |
| 데이터viz | `--viz-lod0..3`, chart 토큰 |

## 4. 새 컴포넌트 생성 규칙 (없을 때만)
1. **위치** — 재사용 프리미티브면 `src/app/components/ui/<name>.tsx`(shadcn/Radix 패턴). 뷰어 도메인 위젯이면 `App.tsx` 내 함수 또는 별 파일.
2. **토큰만** — 색·간격·라운드·그림자·타이포·모션을 **theme.css 토큰**으로. raw hex/px 금지(아이콘 카테고리 색 등 의도된 예외 제외).
3. **light/dark** — 토큰을 쓰면 자동. 하드코딩 다크 배경 금지.
4. **shadcn 규약** — Radix 프리미티브 + `cn()`(clsx+tailwind-merge) + `cva` 변형. 기존 `button.tsx`를 모델로.
5. **가이드에 등록** — `App.tsx`의 알맞은 섹션(§3.1 NAV)에 **데모를 추가**한다. 노출하지 않으면 다음 사람이 "있는지" 알 수 없다 → 반드시 보이게.
6. **검증** — §2로 띄워 light/dark + 상태(hover/active/disabled)를 확인.

## 5. AI 체크리스트 (UI 작업 시작 전 — 매번)
- [ ] `designGuide/guide.md`와 인벤토리(§3)를 확인했다.
- [ ] 필요한 컴포넌트가 이미 있는가? → 있으면 그것을 import해 사용.
- [ ] 없으면 §4 규칙대로 생성하고 `App.tsx`에 데모를 등록했다.
- [ ] 토큰만 사용(하드코딩 색/간격 없음).
- [ ] 가이드 페이지를 띄워 light/dark를 검증했다.

## 6. 관련
- 실행 앱: 이 폴더(`designGuide/`)
- AI 강제 규칙: `keelbase/CLAUDE.md`
- 배경/전략: `docs/report-ui-architecture-and-styleguide.md`
