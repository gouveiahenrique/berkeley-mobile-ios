# Business Requirements: ASDLC-584 — [Events Page] Display (All Day) Indicator Instead of Time on Event Detail Page

Date: 2026-12-21 | Complexity: S/M

## 1. Executive Summary
On the Event Detail page, events marked as All Day currently show a misleading time value (e.g., "12:00 AM") in the time row. The time row must instead show an "All Day" capsule (pill-shaped label), consistent with how the Events list already marks All Day events.

## 2. Problem Statement
- **Current state:** The Events list recognizes All Day events using the event's explicit All Day flag and shows an "All Day" capsule. The Event Detail time row derives its content from the event's date text, so an All Day event shows "12:00 AM". The two screens disagree.
- **Desired state:** For All Day events, the detail time row shows an "All Day" capsule and no clock time. Timed events are unchanged.
- **Business impact:** Students, staff and visitors browsing campus events get accurate information and are not misled into thinking an event starts at midnight.
- **Personas:** Primary: students/campus visitors viewing event details. Secondary: event organizers whose All Day events are published.

### Responsibility boundaries
- The upstream event data supplies the All Day flag; the app must not infer All Day status from time values.
- The All Day flag is optional on an event; when absent it is treated as "not All Day".
- The date row is unaffected and continues to display as today.
- The Events list already shows the All Day capsule; no change is required there.

## 3. Business Rules
- BR-001: An event is All Day only when its All Day flag is explicitly true.
- BR-002: For an All Day event the time row must display an "All Day" capsule (pill-shaped label) instead of any time value.
- BR-003: For an All Day event no clock time (start or end, such as 12:00 AM or 11:59 PM) may appear in the time row.
- BR-004: For a non-All Day event the time row must display exactly as it does today.
- BR-005: The capsule's look must match the existing "All Day" capsule in the Events list for visual consistency.
- BR-006: The date row, title, location and all other detail content must remain unchanged.
- BR-007: An event whose All Day flag is missing must be treated as a timed event (BR-004 applies).
- BR-008: The All Day state must be the same on the list and on the detail page for the same event, including events restored from saved/persisted data.

## 4. Acceptance Criteria
```gherkin
Feature: All Day indicator on Event Detail page

  Scenario: All Day event shows capsule
    Given an event whose All Day flag is true
    When the user opens the Event Detail page
    Then the time row shows an "All Day" capsule
    And no clock time is shown in the time row

  Scenario: All Day event no longer shows 12:00 AM
    Given an All Day event starting at midnight
    When the user opens the Event Detail page
    Then the text "12:00 AM" is not displayed in the time row

  Scenario: Timed event unchanged
    Given an event with All Day flag false and a start and end time
    When the user opens the Event Detail page
    Then the time row shows the time as before
    And no "All Day" capsule is shown

  Scenario: Missing flag treated as timed
    Given an event with no All Day flag
    When the user opens the Event Detail page
    Then the time row behaves as for a timed event

  Scenario: Midnight-start timed event without flag
    Given an event with All Day flag false that starts at midnight
    When the user opens the Event Detail page
    Then the time row shows its time and no "All Day" capsule

  Scenario: Consistency with Events list
    Given an event shown with an "All Day" capsule in the Events list
    When the user opens its Event Detail page
    Then the time row shows an "All Day" capsule

  Scenario: Restored event keeps All Day state
    Given an All Day event that was saved and later restored
    When the user opens its Event Detail page
    Then the time row shows an "All Day" capsule

  Scenario: Date row unaffected
    Given an All Day event
    When the user opens the Event Detail page
    Then the date row shows the event date as before
```

## 5. Non-Functional Requirements
- Performance: no perceptible additional load time on the detail page.
- Accessibility: the capsule text "All Day" must be readable by screen readers and meet existing contrast standards, in light and dark appearance, and scale with the user's text size settings.
- Security: no new data collected or exposed; no authentication changes.
- Reliability: no crash or empty row for any combination of flag and date values.
- Observability: no new logging or analytics required.
- Localization: the label text is "All Day" (English), matching the list.

## 6. Edge Cases & Special Scenarios
- Multi-day All Day event: the time row shows the "All Day" capsule; the date row continues to display as today.
- All Day flag true with end time present: the capsule is shown; times are not.
- Event without end time and flag false: displays as today.
- Event restored from saved data lacking the flag: treated as timed (BR-007) unless the saved state preserves the flag (BR-008 requires it be preserved).
- Very large text size: the capsule must not truncate or overlap the row.

## 7. Out of Scope
- Changes to the Events list, calendar export, or reminders.
- Inferring All Day status from times.
- Redesigning the time row or detail page.
- Changes to upstream event data.
- Localization into other languages.

## 8. Success Metrics
- 100% of All Day events show the capsule and 0% show a clock time on the detail page.
- 0 regressions in timed event display.
- No user-reported confusion about All Day event times after release.

## 9. References
- Related earlier specs for the same request: ASDLC-565, ASDLC-567.
- Observed existing behavior: the Events list uses the All Day flag with a capsule; the detail time row derives from date text; the persisted-event encoding does not appear to include the All Day flag (to be confirmed by the tech lead; see BR-008).
- Open questions: (OQ-1) Capsule styling is assumed identical to the list capsule (BR-005); design may override. (OQ-2) Confirm persisted data keeps the flag (BR-008).
