# iOS Prototype: ASDLC-584 — All Day Event Time Row Fix

## Scope
This prototype covers ONLY: the Event Detail Page time row display for all-day events.

It demonstrates the fix: replacing the misleading "12:00 AM" time with an **"All Day" capsule/pill badge**.

## Design System Source
Extracted from codebase via CodeGraph:

| Token | Value | Source |
|---|---|---|
| Accent color | `#7297E6` | `BMColor.eventAcademic` → `rgb(114,151,230)` |
| Modal background | `#FAFAFA` light / `#414141` dark | `BMColor.modalBackground` |
| Card background | `#FFFFFF` light / `#484747` dark | `BMColor.cardBackground` |
| All Day pill bg | `rgba(120,120,128,0.5)` | `AllDayEventBannerView` → `Capsule().fill(.gray.opacity(0.5))` |
| Font family | Apercu (→ system-ui fallback) | `BMFont.regular/bold/light` |
| Card corner radius | `12px` | `BMDetailHeaderView` `.clipShape(RoundedRectangle(cornerRadius:12))` |
| Image corner radius | `10px` | Thumbnail `.clipShape(RoundedRectangle(cornerRadius:10))` |
| Spacing unit | `16px` | `.padding()` default |
| Nav pattern | NavigationStack push | `EventDetailView` with `.toolbar` items |

## How to Run
1. Open `specs/ASDLC-584/prototype/index.html` in Chrome, Firefox, or Safari
2. No installation, no server, no build step required
3. Renders inside an iPhone 15 Pro frame (393×852)

## Screens

| Screen ID | Name | Description |
|---|---|---|
| `screen-event-detail` | Event Detail Page | Event detail for an all-day event (Cal Day Open House) |

## Navigation Flows
- **Back button** → "Events" label (no-op in prototype; would pop to events list)
- **Calendar+ button** → Add to Calendar (visual only)

## Interactions Implemented
- **Comparison toggle** (below frame): switches time row between "Fixed" (All Day pill) and "Bug" (12:00 AM) states
- Pill entrance animation on switch to fixed mode
- All action buttons have press states

## Acceptance Criteria Coverage

| AC | Screen | Implementation |
|---|---|---|
| All-day events show "All Day" indicator instead of time | `screen-event-detail` | `all-day-pill` replaces time text in the clock row |
| Indicator is capsule/pill shaped | `screen-event-detail` | `border-radius: 50px`, `rgba(120,120,128,0.5)` fill matching `AllDayEventBannerView` |
| Time (12:00 AM) no longer shown for all-day events | `screen-event-detail` | Bug state hidden by default; visible via comparison toggle |

## Key Files Changed (implementation reference)
The fix lives in `EventDetailView.swift` → `BMDetailHeaderView` → `timeView`:
- **Before**: `EventDetailRow(systemImageName: "clock", text: timePart)` always shows time
- **After**: when `event.isAllDay == true`, render an inline `Capsule` badge with "All Day" text instead of `EventDetailRow`
