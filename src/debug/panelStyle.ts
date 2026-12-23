export const PANEL_CSS = `
.dbg{position:fixed;top:calc(var(--sat) + 6px);bottom:calc(var(--sab) + 6px);width:232px;z-index:1000;display:flex;flex-direction:column;
  pointer-events:auto;background:rgba(11,18,20,.86);border:1px solid rgba(181,169,138,.22);border-radius:10px;color:#D8CFB5;
  font:12px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;touch-action:pan-y}
.dbg[hidden],.dbg [hidden]{display:none}
.dbg.right{right:calc(var(--sar) + 6px)}
.dbg.left{left:calc(var(--sal) + 6px)}
.dbg-head{display:flex;align-items:center;gap:4px;padding:4px 4px 4px 12px;border-bottom:1px solid rgba(181,169,138,.16);touch-action:none;cursor:grab}
.dbg-title{flex:1;font-weight:600;letter-spacing:.12em;font-size:11px}
.dbg button{font:inherit;color:inherit;background:rgba(181,169,138,.12);border:0;border-radius:6px;min-width:34px;min-height:34px;padding:0 8px;cursor:pointer;touch-action:manipulation}
.dbg button:active{background:rgba(217,72,28,.55)}
.dbg button:disabled{opacity:.25;background:none;cursor:default}
.dbg-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding:2px 4px 6px 12px}
.dbg-row{display:grid;grid-template-columns:1fr auto 34px;align-items:center;column-gap:6px;touch-action:pan-y}
.dbg-row output{color:#D8CFB5}
.dbg-slider{grid-column:1/-1;position:relative;height:28px;margin-right:8px;touch-action:pan-y;cursor:pointer;border-radius:6px}
.dbg-slider:focus-visible{outline:1px solid #7F929C}
.dbg-track{position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:#24343F;overflow:hidden}
.dbg-fill{height:100%;background:#D9481C}
.dbg-thumb{position:absolute;top:6px;width:16px;height:16px;border-radius:50%;background:#8C8570;box-shadow:0 0 0 1px #0B1214}
.dbg-row input[type=color]{width:44px;height:30px;padding:0;border:0;background:none;touch-action:manipulation}
.dbg-row.color{grid-template-columns:1fr auto auto 34px;min-height:38px}
.dbg-foot{display:flex;flex-wrap:wrap;gap:4px;padding:6px;border-top:1px solid rgba(181,169,138,.16)}
.dbg-foot button{flex:1 0 auto;white-space:nowrap}
.dbg-box{width:100%;height:96px;font:11px/1.35 ui-monospace,monospace;color:#D8CFB5;background:#05090a;border:1px solid rgba(181,169,138,.3);border-radius:6px;padding:6px;
  -webkit-user-select:text;user-select:text;touch-action:pan-y}
.dbg-note{width:100%;color:#7F929C;min-height:0}
.dbg-note:empty{display:none}
`;
