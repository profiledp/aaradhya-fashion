/* Aaradhya Mart — Modern animated navigation */
:root {
  --am-nav-navy: #10243b;
  --am-nav-blue: #1e3a5f;
  --am-nav-gold: #d6b77f;
}
.am-bottom-nav {
  position: fixed;
  left: 10px; right: 10px; bottom: max(10px, env(safe-area-inset-bottom));
  z-index: 10000;
  display: none;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  align-items: center;
  gap: 3px;
  padding: 8px 7px;
  border: 1px solid rgba(214,183,127,.42);
  border-radius: 20px;
  background: rgba(255,255,255,.96);
  box-shadow: 0 12px 34px rgba(16,36,59,.19), 0 2px 8px rgba(16,36,59,.07);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  font-family: Arial, sans-serif;
  isolation: isolate;
}
.am-bottom-nav::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: 5px; bottom: 5px;
  left: var(--am-indicator-left, 7px);
  width: var(--am-indicator-width, 20%);
  border-radius: 14px;
  background: linear-gradient(145deg, var(--am-nav-navy), var(--am-nav-blue));
  box-shadow: 0 5px 14px rgba(16,36,59,.22);
  transition: left .38s cubic-bezier(.2,.85,.25,1), width .38s ease;
  opacity: var(--am-indicator-opacity, 0);
}
.am-bottom-nav a {
  position: relative;
  min-width: 0;
  min-height: 52px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 13px;
  color: #64748b;
  text-decoration: none;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  -webkit-tap-highlight-color: transparent;
  transition: color .25s ease, transform .25s ease;
}
.am-bottom-nav a .am-nav-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 22px;
  font-size: 20px;
  line-height: 1;
  transform-origin: center bottom;
  transition: transform .28s cubic-bezier(.2,.8,.2,1);
}
.am-bottom-nav a.is-active { color: #fff; }
.am-bottom-nav a.is-active .am-nav-icon {
  transform: translateY(-2px) scale(1.13);
  animation: amNavPop .42s cubic-bezier(.2,.8,.2,1);
}
.am-bottom-nav a:active .am-nav-icon { transform: scale(.82); }
.am-bottom-nav a:focus-visible { outline: 2px solid var(--am-nav-gold); outline-offset: 2px; }
.am-bottom-nav .am-nav-count {
  display: inline-flex;
  min-width: 15px; height: 15px;
  padding: 0 4px;
  align-items: center; justify-content: center;
  border-radius: 20px;
  background: var(--am-nav-gold); color: var(--am-nav-navy);
  font-size: 9px; margin-left: 2px; vertical-align: 2px;
  box-shadow: 0 2px 6px rgba(214,183,127,.3);
}
@keyframes amNavPop {
  0% { transform: translateY(2px) scale(.82); }
  65% { transform: translateY(-4px) scale(1.2); }
  100% { transform: translateY(-2px) scale(1.13); }
}
@keyframes amSupportPulse {
  0%,100% { box-shadow: 0 7px 20px rgba(16,36,59,.2), 0 0 0 0 rgba(214,183,127,.25); }
  50% { box-shadow: 0 9px 25px rgba(16,36,59,.24), 0 0 0 8px rgba(214,183,127,0); }
}
.am-support-wrap {
  position: fixed;
  right: 16px;
  bottom: 88px;
  z-index: 10001;
  font-family: Arial, sans-serif;
}
.am-support-toggle {
  width: 52px; height: 52px;
  display: flex; align-items: center; justify-content: center;
  border: 1px solid rgba(214,183,127,.8);
  border-radius: 50%;
  background: linear-gradient(145deg, var(--am-nav-navy), var(--am-nav-blue));
  color: #fff; font-size: 23px; cursor: pointer;
  box-shadow: 0 7px 20px rgba(16,36,59,.2);
  animation: amSupportPulse 2.8s ease-in-out infinite;
}
.am-support-panel {
  position: absolute;
  right: 0; bottom: 62px;
  width: 205px;
  padding: 12px;
  border: 1px solid #e5eaf0;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 12px 30px rgba(16,36,59,.2);
  opacity: 0; visibility: hidden;
  transform: translateY(8px) scale(.97);
  transform-origin: bottom right;
  transition: opacity .2s ease, transform .2s ease, visibility .2s;
}
.am-support-wrap.is-open .am-support-panel {
  opacity: 1; visibility: visible; transform: translateY(0) scale(1);
}
.am-support-title { margin: 0 0 9px; color: var(--am-nav-navy); font-size: 13px; font-weight: 800; }
.am-support-action {
  display: flex; align-items: center; gap: 9px;
  width: 100%; padding: 10px;
  border: 0; border-radius: 9px;
  background: #f3f6fa; color: var(--am-nav-navy);
  text-decoration: none; font-size: 12px; font-weight: 700;
  margin-top: 6px; box-sizing: border-box;
}
.am-support-action.whatsapp { background: #eaf8ef; color: #147a40; }
@media (max-width: 768px) {
  .am-bottom-nav { display: grid; }
  body { padding-bottom: calc(92px + env(safe-area-inset-bottom)) !important; }
  /* Keep existing floating page actions visible above the new bar. */
  .global-cart-btn { bottom: 88px !important; }
  .whatsapp-float-btn { bottom: 88px !important; }
  .track-float-btn { bottom: 150px !important; }
  .am-support-wrap { bottom: calc(88px + env(safe-area-inset-bottom)); }
}
@media (min-width: 769px) {
  .am-bottom-nav { display: none !important; }
  .am-support-wrap { bottom: 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .am-bottom-nav *, .am-bottom-nav::before, .am-support-toggle, .am-support-panel {
    animation: none !important; transition: none !important;
  }
}
