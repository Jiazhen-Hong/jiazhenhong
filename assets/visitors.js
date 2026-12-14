// Keep the Stats4U management link off the public site.
(() => {
  const stats = document.createElement('div');
  stats.className = 'visitor-stats';
  stats.innerHTML = `
    <button type="button" popovertarget="visitor-info" aria-label="Visitor statistics" title="Visitor statistics">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M3 13V9m5 4V3m5 10V6"/>
      </svg>
    </button>
    <div id="visitor-info" popover>
      <strong>Visitor statistics</strong>
      <p>This site uses Stats4U to count visits without cookies. Loading its counter image shares your IP address, browser information and site origin with Stats4U to estimate location and count daily visitors.</p>
      <a href="https://www.stats4u.net/en/privacy" target="_blank" rel="noreferrer">Privacy policy</a>
      <a href="https://www.stats4u.net/index.php?action=insights_workspace&amp;lang=en" target="_blank" rel="noreferrer">My counters ↗</a>
    </div>`;

  const style = document.createElement('style');
  style.textContent = `
    .visitor-stats { display: flex; align-items: center; padding: 0 0 12px max(12px, calc((100% - 1120px) / 2 - 10px)); }
    .visitor-stats > img { width: 1px; height: 1px; }
    .visitor-stats button {
      display: grid; place-items: center; width: 34px; height: 34px; padding: 0;
      border: 0; background: none; color: #858794; cursor: pointer;
    }
    .visitor-stats button:is(:hover, :focus-visible) { color: #ac1839; }
    #visitor-info {
      box-sizing: border-box; inset: auto auto 54px max(12px, calc((100% - 1120px) / 2));
      margin: 0; width: min(310px, 92vw); padding: 18px; border: 1px solid #deddd9;
      border-radius: 10px; background: #fff; color: #434858; box-shadow: 0 6px 24px #191d3314;
      font: 14px/1.5 system-ui, sans-serif;
    }
    #visitor-info strong { color: #191d33; }
    #visitor-info p { font: inherit; color: inherit; margin: 8px 0 12px; }
    #visitor-info a { color: #ac1839; text-decoration: underline; }
    #visitor-info a + a { margin-left: 20px; }
  `;
  document.head.append(style);
  document.body.append(stats);

  // Count public page loads only, never local previews or development builds.
  if (location.hostname === 'jiazhen-hong.github.io' && location.pathname.startsWith('/jiazhenhong/')) {
    stats.insertAdjacentHTML('beforeend', '<img src="https://www.stats4u.net/c/4702142690-980.png" alt="Visitor counter">');
  }
})();
