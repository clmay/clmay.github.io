/* @ds-bundle: {"format":3,"namespace":"VeloPartyDesignSystem_92ded3","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"98e2a7653d59","components/buttons/IconButton.jsx":"2113a8204512"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VeloPartyDesignSystem_92ded3 = window.VeloPartyDesignSystem_92ded3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Velo.party — Button
   Brutalist block button: thick ink border + hard offset shadow that
   collapses on press (the button physically "presses into" the page). */

let _injected = false;
function useVeloButtonStyles() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const css = `
  .velo-btn{
    --_offset: 4px;
    display:inline-flex; align-items:center; justify-content:center; gap:.55em;
    font-family:var(--font-sans); font-weight:var(--fw-bold);
    line-height:1; letter-spacing:var(--tracking-snug);
    border:var(--bw-thick) var(--border-style) var(--border);
    border-radius:var(--radius-md);
    background:var(--surface-card); color:var(--text-strong);
    cursor:pointer; text-decoration:none; white-space:nowrap;
    box-shadow:var(--_offset) var(--_offset) 0 0 var(--ink);
    transform:translate(0,0);
    transition:transform var(--dur-fast) var(--ease-snap),
               box-shadow var(--dur-fast) var(--ease-snap),
               background var(--dur) var(--ease-snap);
  }
  .velo-btn:hover{ transform:translate(-2px,-2px); box-shadow:calc(var(--_offset) + 2px) calc(var(--_offset) + 2px) 0 0 var(--ink); }
  .velo-btn:active{ transform:translate(var(--_offset),var(--_offset)); box-shadow:0 0 0 0 var(--ink); }
  .velo-btn:focus-visible{ outline:none; box-shadow:var(--_offset) var(--_offset) 0 0 var(--ink), 0 0 0 3px var(--paper), 0 0 0 6px var(--focus-ring); }
  .velo-btn[disabled]{ cursor:not-allowed; opacity:.45; transform:none; box-shadow:var(--_offset) var(--_offset) 0 0 var(--ink); }

  .velo-btn--primary{ background:var(--primary); color:var(--text-on-primary); }
  .velo-btn--accent{ background:var(--accent); color:var(--white); }
  .velo-btn--amber{ background:var(--amber-500); color:var(--ink); }
  .velo-btn--ghost{ background:transparent; box-shadow:none; border-color:var(--border); }
  .velo-btn--ghost:hover{ background:var(--primary-soft); transform:translate(0,0); box-shadow:none; }
  .velo-btn--ghost:active{ transform:translate(1px,1px); box-shadow:none; }
  .velo-btn--link{ border:none; box-shadow:none; background:none; padding:0; color:var(--moss-700); text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:3px; }
  .velo-btn--link:hover{ color:var(--accent); transform:none; box-shadow:none; }

  .velo-btn--sm{ font-size:var(--text-sm); padding:8px 14px; --_offset:3px; }
  .velo-btn--md{ font-size:var(--text-base); padding:12px 20px; }
  .velo-btn--lg{ font-size:var(--text-lg); padding:16px 28px; --_offset:5px; }
  .velo-btn--block{ width:100%; }
  `;
  const tag = document.createElement('style');
  tag.setAttribute('data-velo', 'button');
  tag.textContent = css;
  document.head.appendChild(tag);
}
function Button({
  children,
  variant = 'default',
  size = 'md',
  block = false,
  iconLeft = null,
  iconRight = null,
  as = 'button',
  className = '',
  ...rest
}) {
  useVeloButtonStyles();
  const Tag = as;
  const cls = ['velo-btn', `velo-btn--${variant}`, `velo-btn--${size}`, block ? 'velo-btn--block' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), iconLeft, children ? /*#__PURE__*/React.createElement("span", null, children) : null, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Velo.party — IconButton
   Square brutalist button for a single icon. Same press physics as Button. */

let _injected = false;
function useVeloIconButtonStyles() {
  if (_injected || typeof document === 'undefined') return;
  _injected = true;
  const css = `
  .velo-iconbtn{
    --_offset:3px;
    display:inline-flex; align-items:center; justify-content:center;
    border:var(--bw-thick) var(--border-style) var(--border);
    border-radius:var(--radius-md);
    background:var(--surface-card); color:var(--text-strong);
    cursor:pointer; line-height:0;
    box-shadow:var(--_offset) var(--_offset) 0 0 var(--ink);
    transition:transform var(--dur-fast) var(--ease-snap), box-shadow var(--dur-fast) var(--ease-snap), background var(--dur) var(--ease-snap);
  }
  .velo-iconbtn:hover{ transform:translate(-2px,-2px); box-shadow:calc(var(--_offset) + 2px) calc(var(--_offset) + 2px) 0 0 var(--ink); }
  .velo-iconbtn:active{ transform:translate(var(--_offset),var(--_offset)); box-shadow:0 0 0 0 var(--ink); }
  .velo-iconbtn:focus-visible{ outline:none; box-shadow:var(--_offset) var(--_offset) 0 0 var(--ink), 0 0 0 3px var(--paper), 0 0 0 6px var(--focus-ring); }
  .velo-iconbtn[disabled]{ opacity:.45; cursor:not-allowed; }
  .velo-iconbtn--primary{ background:var(--primary); color:var(--white); }
  .velo-iconbtn--accent{ background:var(--accent); color:var(--white); }
  .velo-iconbtn--ghost{ background:transparent; box-shadow:none; border-color:transparent; }
  .velo-iconbtn--ghost:hover{ background:var(--primary-soft); transform:none; box-shadow:none; border-color:var(--border); }
  .velo-iconbtn--sm{ width:34px; height:34px; font-size:16px; }
  .velo-iconbtn--md{ width:42px; height:42px; font-size:20px; }
  .velo-iconbtn--lg{ width:52px; height:52px; font-size:24px; --_offset:4px; }
  `;
  const tag = document.createElement('style');
  tag.setAttribute('data-velo', 'iconbutton');
  tag.textContent = css;
  document.head.appendChild(tag);
}
function IconButton({
  children,
  icon,
  variant = 'default',
  size = 'md',
  label,
  className = '',
  ...rest
}) {
  useVeloIconButtonStyles();
  const cls = ['velo-iconbtn', `velo-iconbtn--${variant}`, `velo-iconbtn--${size}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    "aria-label": label,
    title: label
  }, rest), icon || children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

})();
