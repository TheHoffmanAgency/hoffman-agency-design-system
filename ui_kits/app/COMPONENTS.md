# App UI Components

Examples assume React and either direct imports from `AppUI.jsx` or the compiled
namespace `window.HoffmanAgencyDesignSystem_d10f7f`.

Link `colors_and_type.css` and put `class="tha"` on `<body>` (or `class="tha-scope"`
on the element you mount into). The focus ring, `border-box` sizing, hover and press
states, and reduced motion all come from there. On a dark panel, set
`--focus-ring: var(--tha-lime)` on the panel so the ring stays visible.

## Actions

```jsx
<AppButton>Save brief</AppButton>
<AppButton variant="neutral">Cancel</AppButton>
<AppButton variant="danger">Delete</AppButton>
<AppButton loading>Syncing</AppButton>
```

Use `AppButton` for product commands. It takes `className` and any button attribute. Keep labels direct verbs. Do not use
marketing CTA copy such as "Learn more" inside app workflows.

## Forms

```jsx
<TextField label="Client" placeholder="NovaGraph" />
<TextField label="Budget" prefix="$" suffix="USD" defaultValue="84000" />
<TextareaField label="What changed?" rows={4} />
<SelectField label="Region" options={["APAC", "US", "EMEA"]} />
<DateField label="Target date" defaultValue="2026-07-17" />
<FileField label="Source file" helper="PDF, DOCX, or CSV" />
<SliderField label="Confidence" defaultValue={72} />
<TextField label="Email" error="Enter a work email" />
```

```jsx
<Checkbox label="Notify account team" defaultChecked />
<RadioGroup
  label="Priority channel"
  name="priority"
  defaultValue="earned"
  options={[
    { label: "Earned media", value: "earned" },
    { label: "Social", value: "social" },
  ]}
/>
<Toggle label="Client-visible draft" defaultChecked />
```

Use native form controls where possible. The app kit handles label structure,
helper text, error text, compact spacing, and tokenized borders. Every field gets
its own id, so repeated or non-Latin labels are safe; pass `id` to choose it.
`error` replaces `helper`, marks the field invalid and is announced.

Pass `defaultValue` for a field that looks after itself, or `value` with `onChange`
to control it. `Checkbox` and `Toggle` use `defaultChecked`, or `checked` with `onChange`.
`FileField` never takes `value` (browsers don't allow it).

## Navigation

```jsx
<Tabs
  tabs={[
    { key: "pipeline", label: "Pipeline" },
    { key: "activity", label: "Activity" },
    { key: "assets", label: "Assets" },
  ]}
  defaultKey="pipeline"
  id="account"
  label="Account views"
/>
<div role="tabpanel" id="account-panel-pipeline" aria-labelledby="account-tab-pipeline">…</div>
```

`Tabs` draws the tab row; you draw the panels. Give it an `id` and each tab points at
`<id>-panel-<key>`; name the panels to match, as above. Arrow keys, Home and End move
between tabs.

```jsx
<Breadcrumbs
  items={[
    { label: "Client portal", href: "/portal" },
    { label: "Accounts", href: "/portal/accounts" },
    { label: "NovaGraph" },
  ]}
/>
```

```jsx
<Pagination page={2} total={4} />
<Sidebar items={navItems} activeKey="accounts" />
<MobileMenu
  label="Menu"
  items={[{ label: "Reports", onSelect: openReports }, { label: "Settings", onSelect: openSettings }]}
/>
```

Use `Sidebar` for persistent product navigation. Use `MobileMenu` as a compact
fallback; do not turn product navigation into a marketing nav.

## Feedback

```jsx
<AlertBanner tone="info" title="Weekly report draft is ready">
  Check proof points before sharing with the client.
</AlertBanner>
```

```jsx
<Toast tone="success" title="Saved">
  The client brief is synced.
</Toast>
```

```jsx
<Modal
  open={modalOpen}
  title="Create brief"
  onClose={() => setModalOpen(false)}
  footer={<AppButton>Create</AppButton>}
>
  <TextField label="Client" />
</Modal>
```

```jsx
<Tooltip label="Open details">
  <AppButton variant="ghost">Details</AppButton>
</Tooltip>
<Popover trigger={<AppButton variant="neutral">Queue</AppButton>} title="Review queue">
  Three items need approval.
</Popover>
```

`Modal` and `Drawer` move focus inside when they open, keep Tab inside, close on
Escape, and return focus to the button that opened them. A tall one scrolls inside
itself. Always pass `onClose` and a `title`. `Popover`, `Tooltip`, `Menu` and
`MobileMenu` close on Escape too, and the menus open inside the window near an edge.

Use status color sparingly. The system should stay navy-led and readable.

## Data Display

```jsx
<DataTable
  columns={[
    { key: "account", label: "Account" },
    { key: "owner", label: "Owner" },
    { key: "health", label: "Health" },
  ]}
  rows={[
    { account: "NovaGraph", owner: "M. Lee", health: <Badge tone="success">Strong</Badge> },
  ]}
/>
```

```jsx
<DataList
  items={[
    { label: "Lead", value: "M. Lee" },
    { label: "Market", value: "Enterprise AI" },
  ]}
/>
<Avatar name="Takeo Hoffman" />
<Badge tone="accent">Launch</Badge>
<Divider label="Workflow" />
```

Use `DataTable` for comparison and repeated records. Use `DataList` for a
single object's metadata.

## Disclosure

```jsx
<Accordion
  items={[
    { title: "Coverage review", content: "Three clips need message checks." },
    { title: "Spokesperson prep", content: "Final talking points need review." },
  ]}
/>
```

```jsx
<Drawer open={drawerOpen} title="Account details" onClose={() => setDrawerOpen(false)}>
  <DataList items={items} />
</Drawer>
<Menu
  label="Actions"
  items={[
    { label: "Export CSV", onSelect: exportCsv },
    { label: "Delete", danger: true, onSelect: confirmDelete },
  ]}
/>
```

Each item takes `label`, `onSelect` and, in `Menu`, `danger`. Choosing one closes the menu and
returns focus to its button.

Use disclosure for secondary detail. Do not hide primary workflow steps inside
menus or accordions.

## Progress

```jsx
<ProgressBar label="Launch readiness" value={74} />
<Spinner label="Refreshing" />
<Skeleton lines={3} />
```

Use skeletons for page or panel loading. Use spinners for short inline refresh
states. Use progress bars when the percentage has meaning. A `ProgressBar` without a
visible `label` needs an `aria-label`.

---

<sub>The Hoffman Agency design system.<br>Owned and maintained by **Takeo Apitzsch**, Chief Digital + AI Officer, APAC.<br>[tapitzsch@hoffman.com](mailto:tapitzsch@hoffman.com) · [linkedin.com/in/takeoa](https://www.linkedin.com/in/takeoa/)</sub>
