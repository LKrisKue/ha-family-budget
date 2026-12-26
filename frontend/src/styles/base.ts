import { css } from "lit";

/** Shared rules of all views; same look as "Familienplaner" and "Heizung". */
export const base = css`
  :host { font: 400 var(--fs-body)/1.5 var(--font-text); color: var(--ink); -webkit-font-smoothing: antialiased; }
  *, *::before, *::after { box-sizing: border-box; }
  p, h1, h2, h3, ul, dl, dd { margin: 0; padding: 0; }
  ul { list-style: none; }
  h1, h2, h3 { font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; }
  h1 { font-size: var(--fs-hero); }
  h2 { font-size: var(--fs-large); }
  h3 { font-size: var(--fs-body); }
  button, input { font: inherit; color: inherit; }
  .stack { display: flex; flex-direction: column; gap: var(--sp-4); }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--sp-4);
    min-width: 0;
    padding: var(--sp-5);
    border-radius: var(--r-card);
    background: var(--surface);
    box-shadow: var(--shadow-sm);
  }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--sp-2);
    min-height: var(--target);
    padding: 0 var(--sp-5);
    border: 1px solid var(--border);
    border-radius: var(--r-field);
    background: var(--surface);
    font-weight: 600;
    cursor: pointer;
  }
  .btn svg, .icon-btn svg { width: 22px; height: 22px; flex: none; }
  .btn--primary { background: var(--ink); border-color: var(--ink); color: var(--surface); }
  .btn--danger { background: var(--danger); border-color: var(--danger); color: #fff; }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-row { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
  .icon-btn {
    display: grid;
    place-items: center;
    flex: none;
    width: 44px;
    height: 44px;
    border: 1px solid var(--border);
    border-radius: 50%;
    background: var(--surface);
    cursor: pointer;
  }
  .field { display: flex; flex-direction: column; gap: var(--sp-1); font-weight: 600; }
  .input {
    width: 100%;
    min-height: var(--target);
    padding: 0 var(--sp-4);
    border: 1px solid var(--border-strong);
    border-radius: var(--r-field);
    background: var(--surface);
  }
  button:focus-visible, .input:focus-visible, .file:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
  .soft { color: var(--ink-soft); }
  .small { font-size: var(--fs-small); }
  .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
  .error-text { color: var(--danger); font-weight: 600; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation: none !important; transition: none !important; }
  }
`;
