import { css } from "../lit-shim.js?v=6";

// Matches the panel-wide `select.ha-select` look inside RF Bridge shadow roots.
export const rfSelectStyles = css`
  select.ha-select {
    box-sizing: border-box;
    min-height: 40px;
    width: 100%;
    padding: 8px 36px 8px 12px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, .2));
    border-radius: 8px;
    background-color: var(--secondary-background-color, rgba(0, 0, 0, .04));
    background-image: linear-gradient(45deg, transparent 50%, currentColor 50%),
      linear-gradient(135deg, currentColor 50%, transparent 50%);
    background-position: calc(100% - 18px) 50%, calc(100% - 13px) 50%;
    background-size: 5px 5px, 5px 5px;
    background-repeat: no-repeat;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }
  select.ha-select:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 1px var(--primary-color); }
`;
