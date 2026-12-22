# DateRangePicker

## Objective

Let a person choose and submit a start and end date, optionally including local 24-hour times, through one visible field that shows the selected interval.

## Scope

- One labelled trigger field that displays the selected interval. The endpoint selectors appear together in its dropdown, using the existing calendar input and, when enabled, the existing time input.
- Date-only and date-with-time modes. No timezone conversion or recurrence rules.

## Functional requirements

### FR-01 — Choose an interval

The start and end dates can be typed as `dd/mm/aaaa` or chosen from Portuguese calendars. The end cannot precede the start. A date-only interval may start and end on the same day. Changing the start beyond the selected end clears the end.

The closed control is a single field. It shows the complete selected interval with a configurable `joiner` word (`até` by default); until the interval is complete, it shows a placeholder. Opening the field reveals the labelled start and end selectors in one dropdown.

### FR-02 — Optional times

With time enabled, each endpoint has a 24-hour time input with configurable minute steps (five by default). A completed interval must end strictly after it starts. On the same day, the end time cannot be earlier than or equal to the start time. Changing the start to invalidate the end clears the end time.

### FR-03 — Form and accessibility contract

The single field labels the interval and announces its current value. The dropdown labels each endpoint. Optional start and end names submit separate local strings: `YYYY-MM-DD` in date-only mode and `YYYY-MM-DDTHH:MM` with time. An incomplete or invalid endpoint submits an empty string. Required and disabled states apply to the field and selectors; disabled names are not submitted. A server error can be shown beside the field.

## Acceptance criteria

- **AC-01.1** — Typing or choosing dates changes the two submitted values; an end before the start is rejected.
- **AC-01.2** — A same-day date-only interval is accepted; moving the start beyond the end clears the end.
- **AC-01.3** — Only one field is visible when closed; it opens a dropdown with endpoint selectors, displays the completed interval, uses `até` by default, and accepts a custom joiner.
- **AC-02.1** — With time enabled, completed endpoints submit local datetime strings and a same-day end time must be later than the start.
- **AC-02.2** — Invalid time syntax or a time outside the step does not submit a completed endpoint.
- **AC-03.1** — The trigger has an accessible name and current value; dropdown selectors have distinct labels, and `required`, `disabled`, and server errors are exposed correctly.
- **AC-03.2** — The component has Storybook examples, a Which component row, and form-value guidance.
