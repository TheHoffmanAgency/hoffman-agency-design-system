const ReactRef = typeof React !== 'undefined' ? React : null;

function mergeStyle(...styles) {
  return Object.assign({}, ...styles.filter(Boolean));
}

/* One id per field. The label's Latin letters keep it readable and useId keeps it unique,
   so a Japanese label, a repeated label or a JSX label still links to its own control. */
function useFieldId(label, id) {
  const unique = ReactRef.useId().replace(/:/g, '');
  const slug = typeof label === 'string' ? label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : '';
  return id || `${slug || 'field'}-${unique}`;
}

/* An option is a plain value or { label, value }. An empty string is a real value. */
function readOption(option) {
  if (option === null || typeof option !== 'object') return { value: option, label: option };
  const value = option.value !== undefined ? option.value : option.label;
  return { value, label: option.label !== undefined ? option.label : value };
}

const ERROR_TEXT = '#B83434';  /* darkened from --danger (4.47:1 on sand) to clear 4.5:1 as small text on every light ground */

/* Label, control, message. The message sits outside the label so it does not become part of the
   control's name; the control points at it, and an error is announced when it appears. */
function Field({ id, label, aside, helper, error, style, children }) {
  return (
    <div style={mergeStyle({ font: '600 13px/1.25 var(--font-sans)', color: 'var(--fg-1)', minWidth: 0 }, style)}>
      {aside ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <label htmlFor={id}>{label}</label>
          {aside}
        </div>
      ) : <label htmlFor={id} style={{ display: 'block' }}>{label}</label>}
      {children}
      {error || helper ? (
        <div key={error ? 'error' : 'helper'} id={`${id}-message`} role={error ? 'alert' : undefined} style={{
          font: '400 12px/1.45 var(--font-sans)',
          color: error ? ERROR_TEXT : 'var(--fg-2)',
          marginTop: 6,
        }}>
          {error || helper}
        </div>
      ) : null}
    </div>
  );
}

function fieldAria(id, { helper, error }, describedBy) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [describedBy, helper || error ? `${id}-message` : null].filter(Boolean).join(' ') || undefined,
  };
}

const controlBase = {
  boxSizing: 'border-box',
  width: '100%',
  minHeight: 42,
  padding: '10px 12px',
  border: '1px solid var(--tha-navy-400)',  /* --border-2 (1.53:1) fails the 3:1 UI-boundary minimum at rest */
  borderRadius: 'var(--radius-2)',
  background: 'var(--tha-white)',
  color: 'var(--fg-1)',
  font: '400 14px/1.3 var(--font-sans)',
  outlineColor: 'var(--focus-ring, var(--tha-navy))',
};

export function AppButton({ variant = 'primary', size = 'md', children, className, style, disabled, loading, ...props }) {
  /* --btn-bg is set by the hover and press rules in colors_and_type.css */
  const variants = {
    primary: { background: 'var(--btn-bg, var(--tha-navy))', color: 'var(--tha-lime)', borderColor: 'var(--tha-navy)' },
    secondary: { background: 'var(--btn-bg, var(--tha-lime))', color: 'var(--tha-navy)', borderColor: 'var(--tha-lime)' },
    neutral: { background: 'var(--btn-bg, var(--tha-white))', color: 'var(--tha-navy)', borderColor: 'var(--tha-navy-400)' },
    danger: { background: 'var(--btn-bg, var(--danger))', color: 'var(--tha-white)', borderColor: 'var(--danger)' },
    ghost: { background: 'var(--btn-bg, transparent)', color: 'var(--tha-navy)', borderColor: 'var(--tha-navy)' },
  };
  const sizes = {
    sm: { minHeight: 34, padding: '8px 12px', fontSize: 12 },
    md: { minHeight: 40, padding: '10px 14px', fontSize: 14 },
    lg: { minHeight: 46, padding: '12px 18px', fontSize: 15 },
  };

  return (
    <button
      type="button"
      className={['tha-btn', `tha-btn--${variant}`, className].filter(Boolean).join(' ')}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={mergeStyle({
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        border: '1.5px solid',
        borderRadius: 'var(--radius-0)',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        font: '700 14px/1 var(--font-sans)',
        letterSpacing: 'var(--track-normal)',
        opacity: disabled ? .48 : 1,
        transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
      }, sizes[size], variants[variant], style)}
      {...props}
    >
      {loading ? 'Working...' : children}
    </button>
  );
}

export function TextField({ label, helper, error, id, prefix, suffix, style, inputStyle, 'aria-describedby': describedBy, ...props }) {
  const inputId = useFieldId(label, id);
  const affix = { font: '500 13px/1 var(--font-mono)', color: 'var(--fg-2)' };
  return (
    <Field id={inputId} label={label} helper={helper} error={error} style={style}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 7 }}>
        {prefix ? <span style={affix}>{prefix}</span> : null}
        <input id={inputId} {...fieldAria(inputId, { helper, error }, describedBy)} style={mergeStyle(controlBase, error && { borderColor: 'var(--danger)' }, inputStyle)} {...props} />
        {suffix ? <span style={affix}>{suffix}</span> : null}
      </div>
    </Field>
  );
}

export function TextareaField({ label, helper, error, id, style, inputStyle, rows = 4, 'aria-describedby': describedBy, ...props }) {
  const inputId = useFieldId(label, id);
  return (
    <Field id={inputId} label={label} helper={helper} error={error} style={style}>
      <textarea id={inputId} rows={rows} {...fieldAria(inputId, { helper, error }, describedBy)} style={mergeStyle(controlBase, {
        display: 'block',
        minHeight: 104,
        resize: 'vertical',
        marginTop: 7,
        lineHeight: 1.45,
      }, error && { borderColor: 'var(--danger)' }, inputStyle)} {...props} />
    </Field>
  );
}

export function SelectField({ label, helper, error, id, options = [], style, inputStyle, 'aria-describedby': describedBy, ...props }) {
  const inputId = useFieldId(label, id);
  return (
    <Field id={inputId} label={label} helper={helper} error={error} style={style}>
      <select id={inputId} {...fieldAria(inputId, { helper, error }, describedBy)} style={mergeStyle(controlBase, { display: 'block', marginTop: 7 }, error && { borderColor: 'var(--danger)' }, inputStyle)} {...props}>
        {options.map(readOption).map(option => (
          <option key={String(option.value)} value={option.value}>{option.label}</option>
        ))}
      </select>
    </Field>
  );
}

export function DateField(props) {
  return <TextField type="date" {...props} />;
}

export function FileField({ label, helper, error, id, style, inputStyle, 'aria-describedby': describedBy, ...props }) {
  const inputId = useFieldId(label, id);
  return (
    <Field id={inputId} label={label} helper={helper} error={error} style={style}>
      <input id={inputId} type="file" {...fieldAria(inputId, { helper, error }, describedBy)} style={mergeStyle(controlBase, { display: 'block', marginTop: 7, paddingTop: 9 }, error && { borderColor: 'var(--danger)' }, inputStyle)} {...props} />
    </Field>
  );
}

export function SliderField({ label, helper, error, value, defaultValue = 50, min = 0, max = 100, id, style, onChange, 'aria-describedby': describedBy, ...props }) {
  const inputId = useFieldId(label, id);
  const [local, setLocal] = ReactRef.useState(defaultValue);
  const current = value !== undefined ? value : local;
  return (
    <Field
      id={inputId}
      label={label}
      aside={<span aria-hidden="true" style={{ font: '500 12px/1 var(--font-mono)', color: 'var(--fg-2)' }}>{current}</span>}
      helper={helper}
      error={error}
      style={style}
    >
      <input
        id={inputId}
        type="range"
        value={current}
        min={min}
        max={max}
        onChange={event => {
          setLocal(event.target.value);
          if (onChange) onChange(event);
        }}
        {...fieldAria(inputId, { helper, error }, describedBy)}
        style={{ display: 'block', boxSizing: 'border-box', width: '100%', accentColor: 'var(--tha-navy)', margin: '12px 0 0' }}
        {...props}
      />
    </Field>
  );
}

export function Checkbox({ label, helper, style, ...props }) {
  return (
    <label style={mergeStyle({ display: 'flex', gap: 10, alignItems: 'flex-start', font: '500 14px/1.35 var(--font-sans)', color: 'var(--fg-1)', cursor: 'pointer' }, style)}>
      <input type="checkbox" style={{ width: 17, height: 17, accentColor: 'var(--tha-navy)', marginTop: 1 }} {...props} />
      <span>
        {label}
        {helper ? <span style={{ display: 'block', marginTop: 3, font: '400 12px/1.4 var(--font-sans)', color: 'var(--fg-2)' }}>{helper}</span> : null}
      </span>
    </label>
  );
}

export function RadioGroup({ label, name, options = [], value, defaultValue, style, onChange }) {
  const fallbackName = ReactRef.useId();
  const [local, setLocal] = ReactRef.useState(defaultValue);
  const current = value !== undefined ? value : local;
  return (
    <fieldset style={mergeStyle({ border: 0, padding: 0, margin: 0, minWidth: 0 }, style)}>
      <legend style={{ font: '600 13px/1.25 var(--font-sans)', color: 'var(--fg-1)', marginBottom: 10, padding: 0 }}>{label}</legend>
      <div style={{ display: 'grid', gap: 9 }}>
        {options.map(readOption).map(option => (
          <label key={String(option.value)} style={{ display: 'flex', gap: 10, alignItems: 'center', font: '500 14px/1.3 var(--font-sans)', color: 'var(--fg-1)', cursor: 'pointer' }}>
            <input
              type="radio"
              name={name || fallbackName}
              value={option.value}
              checked={current === option.value}
              onChange={event => {
                setLocal(option.value);
                if (onChange) onChange(event);
              }}
              style={{ width: 17, height: 17, accentColor: 'var(--tha-navy)' }}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({ label, checked, defaultChecked = false, onChange, style }) {
  const [local, setLocal] = ReactRef.useState(defaultChecked);
  const isOn = checked !== undefined ? checked : local;
  return (
    <label style={mergeStyle({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, font: '600 14px/1.25 var(--font-sans)', color: 'var(--fg-1)', cursor: 'pointer' }, style)}>
      <span>{label}</span>
      <span style={{ position: 'relative', width: 42, height: 24, display: 'inline-flex', alignItems: 'center' }}>
        <input
          type="checkbox"
          role="switch"
          className="tha-toggle-input"
          checked={isOn}
          onChange={event => {
            if (checked === undefined) setLocal(event.target.checked);
            if (onChange) onChange(event);
          }}
          style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
        />
        <span aria-hidden="true" className="tha-toggle-track" style={{
          width: 42,
          height: 24,
          borderRadius: 'var(--radius-pill)',
          background: isOn ? 'var(--tha-navy)' : 'var(--tha-navy-400)',  /* navy-200 is 1.5:1 on white: an off switch nobody sees */
          transition: 'background var(--dur-fast) var(--ease-out)',
        }} />
        <span aria-hidden="true" style={{
          position: 'absolute',
          top: 3,
          left: isOn ? 21 : 3,
          width: 18,
          height: 18,
          borderRadius: 'var(--radius-pill)',
          background: isOn ? 'var(--tha-lime)' : 'var(--tha-white)',
          transition: 'left var(--dur-fast) var(--ease-out)',
        }} />
      </span>
    </label>
  );
}

/* Arrow keys, Home and End move between tabs; only the selected one is a Tab stop.
   Pass id to link panels: tab "reports-tab-<key>" controls the element with id "reports-panel-<key>". */
export function Tabs({ tabs = [], activeKey, defaultKey, onChange, id, label, style }) {
  const [local, setLocal] = ReactRef.useState(defaultKey || (tabs[0] && tabs[0].key));
  const listRef = ReactRef.useRef(null);
  const active = activeKey || local;
  const tabStop = tabs.some(tab => tab.key === active) ? active : tabs[0] && tabs[0].key;
  const select = key => {
    setLocal(key);
    if (onChange) onChange(key);
  };
  const onKeyDown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;  /* Alt+Left is the browser's Back */
    const nodes = Array.from(listRef.current.querySelectorAll('[role="tab"]'));
    const index = nodes.indexOf(document.activeElement);
    const target = {
      ArrowRight: (index + 1) % nodes.length,
      ArrowLeft: (index - 1 + nodes.length) % nodes.length,
      Home: 0,
      End: nodes.length - 1,
    }[event.key];
    if (index < 0 || target === undefined) return;
    event.preventDefault();
    nodes[target].focus();
    select(tabs[target].key);
  };
  return (
    <div ref={listRef} role="tablist" aria-label={label} onKeyDown={onKeyDown} style={mergeStyle({ display: 'flex', gap: 2, borderBottom: '1px solid var(--border-2)' }, style)}>
      {tabs.map(tab => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          id={id ? `${id}-tab-${tab.key}` : undefined}
          aria-controls={id ? `${id}-panel-${tab.key}` : undefined}
          aria-selected={active === tab.key}
          tabIndex={tabStop === tab.key ? 0 : -1}
          onClick={() => select(tab.key)}
          style={{
            padding: '11px 14px 9px',
            border: 0,
            /* the lime rule alone is 1.3:1 on paper; the navy edge under it carries the state */
            borderBottom: active === tab.key ? '2px solid var(--tha-navy)' : '2px solid transparent',
            boxShadow: active === tab.key ? 'inset 0 -3px 0 var(--tha-lime)' : 'none',
            background: active === tab.key ? 'var(--tha-navy-050)' : 'transparent',
            color: active === tab.key ? 'var(--tha-navy)' : 'var(--fg-2)',
            font: '700 13px/1 var(--font-sans)',
            cursor: 'pointer',
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function Breadcrumbs({ items = [], style }) {
  return (
    <nav aria-label="Breadcrumb" style={mergeStyle({ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', font: '500 12px/1 var(--font-sans)' }, style)}>
      {items.map((item, index) => (
        <React.Fragment key={item.href || item.label}>
          {index > 0 ? <span style={{ color: 'var(--fg-3)' }}>/</span> : null}
          <a href={item.href || '#'} aria-current={index === items.length - 1 ? 'page' : undefined} style={{ color: index === items.length - 1 ? 'var(--fg-1)' : 'var(--fg-link)', textDecoration: 'none' }}>
            {item.label}
          </a>
        </React.Fragment>
      ))}
    </nav>
  );
}

export function Pagination({ page = 1, total = 5, onPageChange, style }) {
  const pages = Array.from({ length: total }, (_, index) => index + 1);
  return (
    <nav aria-label="Pagination" style={mergeStyle({ display: 'flex', alignItems: 'center', gap: 6 }, style)}>
      {pages.map(item => (
        <button
          key={item}
          type="button"
          aria-current={item === page ? 'page' : undefined}
          onClick={() => onPageChange && onPageChange(item)}
          style={{
            minWidth: 34,
            height: 34,
            border: '1px solid var(--tha-navy-400)',
            background: item === page ? 'var(--tha-navy)' : 'var(--tha-white)',
            color: item === page ? 'var(--tha-lime)' : 'var(--fg-1)',
            font: '700 12px/1 var(--font-sans)',
            cursor: 'pointer',
          }}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}

export function Sidebar({ items = [], activeKey, onNavigate, style }) {
  return (
    <aside style={mergeStyle({ '--focus-ring': 'var(--tha-lime)', boxSizing: 'border-box', width: 232, background: 'var(--tha-navy)', color: 'var(--fg-on-dark)', padding: 18, display: 'grid', gap: 20, alignContent: 'start' }, style)}>
      <img src="../../assets/logo-horizontal-white-lime.svg" alt="The Hoffman Agency" style={{ height: 30, width: 'auto' }} />
      <nav style={{ display: 'grid', gap: 4 }}>
        {items.map(item => (
          <button
            key={item.key}
            type="button"
            onClick={() => onNavigate && onNavigate(item.key)}
            aria-current={activeKey === item.key ? 'page' : undefined}
            style={{
              width: '100%',
              textAlign: 'left',
              padding: '11px 12px',
              border: 0,
              borderLeft: activeKey === item.key ? '4px solid var(--tha-lime)' : '4px solid transparent',
              background: activeKey === item.key ? 'rgba(255,255,255,.08)' : 'transparent',
              color: activeKey === item.key ? 'var(--tha-lime)' : 'var(--tha-navy-100)',
              font: '700 13px/1 var(--font-sans)',
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

/* Puts a position: fixed panel at a point in the window. A transformed or scaled ancestor has its own
   origin and units, so measure where the panel is and shift it from there. */
function moveTo(panel, left, top) {
  if (!panel.style.left) panel.style.left = panel.style.top = '0px';
  const now = panel.getBoundingClientRect();
  const scale = now.width / panel.offsetWidth || 1;
  panel.style.left = `${parseFloat(panel.style.left) + (left - now.left) / scale}px`;
  panel.style.top = `${parseFloat(panel.style.top) + (top - now.top) / scale}px`;
}

/* Runs place() while the panel is open, and again whenever anything scrolls, the window changes size,
   or the panel or the page grows: content that loads late doesn't re-render the popup. */
function usePlacement(open, place, panelRef) {
  ReactRef.useLayoutEffect(() => {
    if (!open) return undefined;
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    const sizes = new ResizeObserver(() => requestAnimationFrame(place));
    sizes.observe(panelRef.current);
    sizes.observe(document.body);
    return () => {
      sizes.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  });
}

/* Shared by Popover, Menu and MobileMenu. Escape closes and hands focus back to the trigger; a press
   outside, or focus moving on, closes. The panel is fixed to the window, so a Modal or Drawer that
   scrolls can't clip it. It lines up with the trigger's right edge, opens upwards when there is no
   room below, and never leaves the window. */
function usePopup(gap) {
  const [open, setOpen] = ReactRef.useState(false);
  const rootRef = ReactRef.useRef(null);
  const panelRef = ReactRef.useRef(null);

  const close = returnFocus => {
    setOpen(false);
    const trigger = returnFocus && rootRef.current && rootRef.current.querySelector('button, a[href], [tabindex]');
    if (trigger) trigger.focus();
  };

  usePlacement(open, () => {
    const panel = panelRef.current;
    if (!rootRef.current || !panel) return;
    const root = rootRef.current.getBoundingClientRect();
    const { clientWidth, clientHeight } = document.documentElement;
    panel.style.overflowY = panel.scrollHeight > clientHeight - 16 ? 'auto' : '';  /* only when it must: it clips the focus ring */
    const { width, height } = panel.getBoundingClientRect();
    const lowest = clientHeight - 8 - height;
    const above = root.top - gap - height;
    let top = root.bottom + gap;
    if (top > lowest) top = above >= 8 ? above : Math.max(8, lowest);
    moveTo(panel, Math.max(8, Math.min(root.right - width, clientWidth - 8 - width)), top);
  }, panelRef);

  ReactRef.useEffect(() => {
    if (!open) return undefined;
    const onPress = event => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPress, true);
    return () => document.removeEventListener('pointerdown', onPress, true);
  }, [open]);

  const rootProps = {
    ref: rootRef,
    'data-popup': '',
    onKeyDown: event => {
      if (event.key !== 'Escape' || !open) return;
      if (event.target.closest('[role="dialog"]') !== rootRef.current.closest('[role="dialog"]')) return;  /* a dialog opened in here takes its own */
      event.stopPropagation();  /* one Escape closes this, not the Modal around it */
      close(true);
    },
    onBlur: event => {
      if (open && event.relatedTarget && !rootRef.current.contains(event.relatedTarget)) setOpen(false);
    },
  };
  const panelStyle = {
    '--focus-ring': 'var(--tha-navy)',  /* a light panel, even when opened from a dark section */
    position: 'fixed',
    transition: 'none',  /* a page-wide transition would animate each move */
    boxSizing: 'border-box',
    maxWidth: 'calc(100vw - 16px)',
    maxHeight: 'calc(100vh - 16px)',
    background: 'var(--tha-white)',
    border: '1px solid var(--border-2)',
    boxShadow: 'var(--shadow-2)',
    zIndex: 10,
  };
  return { open, setOpen, close, rootProps, panelRef, panelStyle };
}

function PopupMenu({ label, variant, items, gap, minWidth, itemStyle, style }) {
  const { open, setOpen, close, rootProps, panelRef, panelStyle } = usePopup(gap);
  const menuId = ReactRef.useId();

  ReactRef.useEffect(() => {
    const first = open && panelRef.current && panelRef.current.querySelector('[role="menuitem"]');
    if (first) first.focus();
  }, [open]);

  const onMenuKeyDown = event => {
    if (event.key === 'Tab') close(true);  /* no preventDefault: Tab then carries on from the trigger */
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const nodes = Array.from(panelRef.current.querySelectorAll('[role="menuitem"]'));
    const index = nodes.indexOf(document.activeElement);
    const target = {
      ArrowDown: (index + 1) % nodes.length,
      ArrowUp: (index - 1 + nodes.length) % nodes.length,
      Home: 0,
      End: nodes.length - 1,
    }[event.key];
    if (target === undefined || !nodes[target]) return;
    event.preventDefault();
    nodes[target].focus();
  };

  return (
    <div {...rootProps} style={mergeStyle({ position: 'relative', display: 'inline-block' }, style)}>
      <AppButton
        variant={variant}
        size="sm"
        onClick={() => setOpen(!open)}
        onKeyDown={event => {
          if (event.key !== 'ArrowDown' || open) return;
          event.preventDefault();
          setOpen(true);
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
      >{label}</AppButton>
      {open ? (
        <div ref={panelRef} id={menuId} role="menu" aria-label={typeof label === 'string' ? label : undefined} onKeyDown={onMenuKeyDown} style={mergeStyle(panelStyle, { width: 'max-content', minWidth })}>
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                close(true);
                if (item.onSelect) item.onSelect();
              }}
              style={mergeStyle({
                display: 'block',
                width: '100%',
                textAlign: 'left',
                border: 0,
                borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0,
                background: 'transparent',
                color: item.danger ? 'var(--danger)' : 'var(--fg-1)',
                font: '600 13px/1 var(--font-sans)',
                cursor: 'pointer',
              }, itemStyle)}
            >{item.label}</button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function MobileMenu({ label = 'Menu', items = [], style }) {
  return <PopupMenu label={label} variant="ghost" items={items} gap={8} minWidth={220} itemStyle={{ padding: '12px 14px' }} style={style} />;
}

export function AlertBanner({ tone = 'info', title, children, style }) {
  const tones = {
    info: { color: 'var(--tha-teal)', bg: 'var(--tha-navy-050)' },
    success: { color: 'var(--success)', bg: 'var(--tha-lime-050)' },
    warning: { color: 'var(--warning)', bg: 'var(--tha-lime-050)', labelColor: '#A06300' /* darkened from --warning #E08A00 (2.6:1) to clear 4.5:1 as title text on lime-050 */ },
    danger: { color: 'var(--danger)', bg: 'var(--tha-navy-050)' },
  };
  const toneStyle = tones[tone] || tones.info;
  return (
    <div role="status" style={mergeStyle({ background: toneStyle.bg, borderRadius: 6, padding: '13px 14px', color: 'var(--fg-1)' }, style)}>
      <div style={{ font: '700 14px/1.25 var(--font-sans)', color: toneStyle.labelColor || toneStyle.color }}>{title}</div>
      {children ? <div style={{ marginTop: 4, font: '400 13px/1.45 var(--font-sans)', color: 'var(--fg-2)' }}>{children}</div> : null}
    </div>
  );
}

export function Toast({ tone = 'info', title, children, action, style }) {
  return (
    <div role="status" style={mergeStyle({ boxSizing: 'border-box', width: 320, maxWidth: '100%', background: 'var(--tha-white)', border: '1px solid var(--border-2)', boxShadow: 'var(--shadow-3)', padding: 14, display: 'grid', gap: 8 }, style)}>
      <Badge tone={tone} style={{ justifySelf: 'start' }}>{tone}</Badge>
      <div style={{ font: '700 15px/1.2 var(--font-sans)', color: 'var(--fg-1)' }}>{title}</div>
      {children ? <div style={{ font: '400 13px/1.45 var(--font-sans)', color: 'var(--fg-2)' }}>{children}</div> : null}
      {action ? <div>{action}</div> : null}
    </div>
  );
}

/* Open dialogs, topmost last. Only the top one answers the keyboard, so a confirm Modal over a Drawer
   gets Tab and Escape to itself. */
const openDialogs = [];

/* A radio group is one Tab stop, whichever of its options holds it. */
const sameStop = (a, b) => a === b || Boolean(a && b && a.type === 'radio' && b.type === 'radio' && a.name && a.name === b.name);

function useFocusTrap(open, onClose) {
  const containerRef = ReactRef.useRef(null);
  const onCloseRef = ReactRef.useRef(onClose);
  /* Hosts usually pass an inline onClose, a new function on every render. Reading it from a ref keeps
     the trap from re-running, which would throw focus back to Close after each keystroke in a field. */
  onCloseRef.current = onClose;
  ReactRef.useEffect(() => {
    if (!open) return undefined;
    const node = containerRef.current;
    /* A popup closes when the dialog takes focus, and its contents go with it: return to its trigger. */
    const opener = document.activeElement || document.body;
    let popup = null;
    for (let at = opener.closest('[data-popup]'); at && !at.contains(node); at = at.parentElement.closest('[data-popup]')) popup = at;
    const dialog = { node, returnTo: (popup && popup.querySelector('button, a[href], [tabindex]')) || opener };
    /* A dialog nested in this one runs its effect first; keep it above. */
    const nested = openDialogs.findIndex(other => node.contains(other.node));
    openDialogs.splice(nested < 0 ? openDialogs.length : nested, 0, dialog);
    const isTop = () => openDialogs[openDialogs.length - 1] === dialog;

    const getFocusable = () => {
      /* A scrolling body has to be a Tab stop, or a dialog that is all text can't be scrolled by key. */
      const body = node.querySelector(':scope > [data-dialog-body]');
      if (body && body.scrollHeight > body.clientHeight) body.tabIndex = 0;
      else if (body) body.removeAttribute('tabindex');
      return Array.from(node.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(item => item.tabIndex >= 0 && item.getClientRects().length > 0);
    };
    const firstStop = getFocusable()[0] || node;
    if (isTop()) firstStop.focus();

    function onKeyDown(event) {
      if (!isTop() || event.defaultPrevented) return;
      if (event.key === 'Escape') {
        event.preventDefault();  /* tells the dialog below that this one is spoken for */
        if (onCloseRef.current) onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (!items.length) {
        event.preventDefault();
        node.focus();
        return;
      }
      const active = document.activeElement;
      const first = items[0];
      const end = items[items.length - 1];
      const inside = node.contains(active);
      const pastEnd = inside && Boolean(end.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (event.shiftKey && (!inside || active === node || sameStop(active, first))) {
        event.preventDefault();
        (items.find(item => sameStop(item, end) && item.checked) || end).focus();
      } else if (!event.shiftKey && (!inside || pastEnd || sameStop(active, end))) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const wasTop = isTop();
      const at = openDialogs.indexOf(dialog);
      openDialogs.splice(at, 1);
      if (wasTop) {
        if (dialog.returnTo && dialog.returnTo.focus) dialog.returnTo.focus();
      } else if (node.contains(openDialogs[at].returnTo)) {
        openDialogs[at].returnTo = dialog.returnTo;  /* the opener is going away with this dialog */
      }
    };
  }, [open]);
  return containerRef;
}

/* Taller than the window: the body scrolls between a fixed header and footer. */
export function Modal({ open, title, children, footer, onClose, style }) {
  const dialogRef = useFocusTrap(open, onClose);
  const titleId = ReactRef.useId();
  if (!open) return null;
  return (
    <div role="presentation" style={{ position: 'fixed', inset: 0, boxSizing: 'border-box', background: 'rgba(14,28,43,.46)', display: 'grid', placeItems: 'center', padding: 24, overflowY: 'auto', zIndex: 50 }}>
      <section ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId} style={mergeStyle({ '--focus-ring': 'var(--tha-navy)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', width: 'min(560px, 100%)', maxHeight: 'calc(100vh - 48px)', background: 'var(--tha-white)', border: '1px solid var(--border-2)', boxShadow: 'var(--shadow-3)' }, style)}>
        <header style={{ flex: 'none', display: 'flex', justifyContent: 'space-between', gap: 16, padding: '18px 20px', borderBottom: '1px solid var(--border-2)' }}>
          <h2 id={titleId} style={{ margin: 0, font: '700 20px/1.2 var(--font-sans)', color: 'var(--fg-1)' }}>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" style={{ flex: 'none', width: 32, height: 32, border: 0, background: 'var(--tha-navy-050)', color: 'var(--fg-1)', cursor: 'pointer', font: '700 18px/1 var(--font-sans)' }}>x</button>
        </header>
        <div data-dialog-body="" style={{ padding: 20, minHeight: 0, overflowY: 'auto' }}>{children}</div>
        {footer ? <footer style={{ flex: 'none', display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 10, padding: '14px 20px', borderTop: '1px solid var(--border-2)' }}>{footer}</footer> : null}
      </section>
    </div>
  );
}

/* Fixed to the window like the popups. The gap to the trigger is padding, so the pointer can cross it
   onto the tooltip. */
export function Tooltip({ label, children, style }) {
  const [open, setOpen] = ReactRef.useState(false);
  const tipId = ReactRef.useId();
  const rootRef = ReactRef.useRef(null);
  const tipRef = ReactRef.useRef(null);
  usePlacement(open, () => {
    const tip = tipRef.current;
    if (!rootRef.current || !tip) return;
    const root = rootRef.current.getBoundingClientRect();
    const { width, height } = tip.getBoundingClientRect();
    const edge = document.documentElement.clientWidth - 8;
    moveTo(tip, Math.max(8, Math.min(root.left + (root.width - width) / 2, edge - width)), root.top >= height ? root.top - height : root.bottom);
  }, tipRef);
  ReactRef.useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = event => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [open]);
  const trigger = ReactRef.isValidElement(children)
    ? ReactRef.cloneElement(children, { 'aria-describedby': [children.props['aria-describedby'], tipId].filter(Boolean).join(' ') })
    : children;
  return (
    <span ref={rootRef} style={mergeStyle({ position: 'relative', display: 'inline-flex' }, style)} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {trigger}
      <span ref={tipRef} id={tipId} role="tooltip" style={{ display: open ? 'block' : 'none', position: 'fixed', transition: 'none', maxWidth: 'calc(100vw - 16px)', boxSizing: 'border-box', padding: '8px 0', zIndex: 10 }}>
        <span style={{ display: 'block', background: 'var(--tha-navy)', color: 'var(--tha-white)', padding: '7px 9px', font: '600 12px/1.2 var(--font-sans)', width: 'max-content', maxWidth: '100%', boxSizing: 'border-box' }}>{label}</span>
      </span>
    </span>
  );
}

export function Popover({ trigger, title, children, style }) {
  const { open, setOpen, rootProps, panelRef, panelStyle } = usePopup(8);
  const titleId = ReactRef.useId();
  return (
    <span {...rootProps} style={mergeStyle({ position: 'relative', display: 'inline-flex' }, style)}>
      <span onClick={() => setOpen(!open)}>
        {ReactRef.isValidElement(trigger) ? ReactRef.cloneElement(trigger, { 'aria-expanded': open }) : trigger}
      </span>
      {open ? (
        /* tabIndex -1: pressing the text keeps focus in here, so Escape still closes it */
        <section ref={panelRef} tabIndex={-1} role="group" aria-labelledby={title ? titleId : undefined} style={mergeStyle(panelStyle, { width: 260, padding: 14 })}>
          {title ? <div id={titleId} style={{ font: '700 14px/1.2 var(--font-sans)', color: 'var(--fg-1)', marginBottom: 8 }}>{title}</div> : null}
          <div style={{ font: '400 13px/1.45 var(--font-sans)', color: 'var(--fg-2)' }}>{children}</div>
        </section>
      ) : null}
    </span>
  );
}

export function DataTable({ columns = [], rows = [], style }) {
  return (
    <div style={mergeStyle({ overflowX: 'auto', border: '1px solid var(--border-2)', background: 'var(--bg-2)' }, style)}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 560 }}>
        <thead>
          <tr>
            {columns.map(column => <th key={column.key} scope="col" style={{ textAlign: 'left', padding: '11px 12px', borderBottom: '1px solid var(--border-2)', background: 'var(--tha-navy-050)', font: '700 11px/1 var(--font-sans)', letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase', color: 'var(--fg-2)' }}>{column.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map(column => <td key={column.key} style={{ padding: '12px', borderBottom: index < rows.length - 1 ? '1px solid var(--border-3)' : 0, font: '400 13px/1.35 var(--font-sans)', color: 'var(--fg-1)' }}>{row[column.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DataList({ items = [], style }) {
  return (
    <dl style={mergeStyle({ display: 'grid', gridTemplateColumns: 'minmax(120px, .7fr) 1fr', gap: 0, margin: 0, border: '1px solid var(--border-2)', background: 'var(--bg-2)' }, style)}>
      {items.map((item, index) => (
        <React.Fragment key={item.label}>
          <dt style={{ padding: '11px 12px', borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0, font: '700 12px/1.25 var(--font-sans)', color: 'var(--fg-2)' }}>{item.label}</dt>
          <dd style={{ margin: 0, padding: '11px 12px', borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0, font: '500 13px/1.35 var(--font-sans)', color: 'var(--fg-1)' }}>{item.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

export function Avatar({ name, src, size = 36, style }) {
  const initials = String(name || '').split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return src ? (
    <img src={src} alt={name || ''} style={mergeStyle({ flex: 'none', width: size, height: size, borderRadius: 'var(--radius-pill)', objectFit: 'cover', border: '1px solid var(--border-2)' }, style)} />
  ) : (
    <span role="img" aria-label={name || 'No name'} style={mergeStyle({ flex: 'none', width: size, height: size, borderRadius: 'var(--radius-pill)', display: 'inline-grid', placeItems: 'center', background: 'var(--tha-navy)', color: 'var(--tha-lime)', font: '700 12px/1 var(--font-sans)' }, style)}>{initials}</span>
  );
}

export function Badge({ tone = 'neutral', children, style }) {
  const tones = {
    neutral: { color: 'var(--tha-navy)', bg: 'var(--tha-navy-050)', border: 'var(--border-2)' },
    info: { color: 'var(--tha-teal)', bg: 'var(--tha-navy-050)', border: 'var(--tha-teal)' },
    success: { color: 'var(--success)', bg: 'var(--tha-lime-050)', border: 'var(--success)' },
    warning: { color: 'var(--tha-navy)', bg: 'var(--warning)', border: 'var(--warning)' },
    danger: { color: 'var(--danger)', bg: 'var(--tha-navy-050)', border: 'var(--danger)' },
    accent: { color: 'var(--tha-navy)', bg: 'var(--tha-lime)', border: 'var(--tha-lime)' },
  };
  const toneStyle = tones[tone] || tones.neutral;
  return (
    <span style={mergeStyle({ display: 'inline-flex', alignItems: 'center', minHeight: 24, padding: '5px 8px', border: `1px solid ${toneStyle.border}`, borderRadius: 'var(--radius-pill)', background: toneStyle.bg, color: toneStyle.color, font: '700 11px/1 var(--font-sans)', textTransform: 'uppercase', letterSpacing: 'var(--track-wide)' }, style)}>
      {children}
    </span>
  );
}

export function Divider({ label, style }) {
  const rule = { flex: 1, height: 1, background: 'var(--border-2)' };
  return (
    <div style={mergeStyle({ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--fg-2)', font: '700 11px/1 var(--font-sans)', letterSpacing: 'var(--track-eyebrow)', textTransform: 'uppercase' }, style)}>
      <span style={rule} />
      {label ? <span>{label}</span> : null}
      {label ? <span style={rule} /> : null}
    </div>
  );
}

export function Accordion({ items = [], defaultOpen = 0, style }) {
  const [open, setOpen] = ReactRef.useState(defaultOpen);
  return (
    <div style={mergeStyle({ border: '1px solid var(--border-2)', background: 'var(--bg-2)' }, style)}>
      {items.map((item, index) => (
        <section key={item.title} style={{ borderBottom: index < items.length - 1 ? '1px solid var(--border-3)' : 0 }}>
          <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)} style={{ width: '100%', padding: '14px 16px', border: 0, background: 'transparent', display: 'flex', justifyContent: 'space-between', alignItems: 'center', font: '700 14px/1.2 var(--font-sans)', color: 'var(--fg-1)', cursor: 'pointer' }}>
            {item.title}
            <span aria-hidden="true">{open === index ? '-' : '+'}</span>
          </button>
          {open === index ? <div style={{ padding: '0 16px 16px', font: '400 13px/1.5 var(--font-sans)', color: 'var(--fg-2)' }}>{item.content}</div> : null}
        </section>
      ))}
    </div>
  );
}

export function Drawer({ open, title, children, onClose, side = 'right', style }) {
  const drawerRef = useFocusTrap(open, onClose);
  const titleId = ReactRef.useId();
  if (!open) return null;
  return (
    <div role="presentation" style={{ position: 'fixed', inset: 0, background: 'rgba(14,28,43,.32)', zIndex: 45 }}>
      <aside ref={drawerRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId} style={mergeStyle({ '--focus-ring': 'var(--tha-navy)', boxSizing: 'border-box', position: 'absolute', top: 0, bottom: 0, [side]: 0, width: 'min(380px, 92vw)', overflowY: 'auto', background: 'var(--tha-white)', borderLeft: side === 'right' ? '1px solid var(--border-2)' : 0, borderRight: side === 'left' ? '1px solid var(--border-2)' : 0, boxShadow: 'var(--shadow-3)', padding: 20 }, style)}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 18 }}>
          <h2 id={titleId} style={{ margin: 0, font: '700 20px/1.2 var(--font-sans)', color: 'var(--fg-1)' }}>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" style={{ flex: 'none', width: 32, height: 32, border: 0, background: 'var(--tha-navy-050)', color: 'var(--fg-1)', cursor: 'pointer', font: '700 18px/1 var(--font-sans)' }}>x</button>
        </header>
        {children}
      </aside>
    </div>
  );
}

export function Menu({ label = 'Actions', items = [], style }) {
  return <PopupMenu label={label} variant="neutral" items={items} gap={6} minWidth={180} itemStyle={{ padding: '11px 12px' }} style={style} />;
}

/* Without a visible label, pass aria-label so the bar has a name. */
export function ProgressBar({ value = 0, max = 100, label, 'aria-label': ariaLabel, style }) {
  const labelId = ReactRef.useId();
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div style={mergeStyle({ display: 'grid', gap: 8 }, style)}>
      {label ? <div style={{ display: 'flex', justifyContent: 'space-between', font: '600 12px/1 var(--font-sans)', color: 'var(--fg-2)' }}><span id={labelId}>{label}</span><span>{pct}%</span></div> : null}
      <div
        role="progressbar"
        aria-label={label ? undefined : ariaLabel || 'Progress'}
        aria-labelledby={label ? labelId : undefined}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        style={{ height: 8, background: 'var(--tha-navy-100)', overflow: 'hidden' }}
      >
        {/* navy, not lime: lime on this track is 1.1:1 */}
        <div style={{ width: `${pct}%`, height: '100%', background: 'var(--tha-navy)' }} />
      </div>
    </div>
  );
}

export function Spinner({ label = 'Loading', size = 24, style }) {
  return (
    <span role="status" aria-label={label} style={mergeStyle({ display: 'inline-grid', placeItems: 'center', width: size, height: size }, style)}>
      <span style={{ width: size, height: size, border: '3px solid var(--tha-navy-100)', borderTopColor: 'var(--tha-navy)', borderRadius: 'var(--radius-pill)', animation: 'tha-spin 900ms linear infinite' }} />
    </span>
  );
}

export function Skeleton({ lines = 3, style }) {
  return (
    <div aria-hidden="true" style={mergeStyle({ display: 'grid', gap: 8 }, style)}>
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} style={{ height: 12, width: index === lines - 1 ? '64%' : '100%', background: 'var(--tha-navy-100)', display: 'block' }} />
      ))}
    </div>
  );
}
