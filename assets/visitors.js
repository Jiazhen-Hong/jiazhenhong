(() => {
  // Share one counter across the public site without counting local previews.
  if (location.hostname !== 'jiazhen-hong.github.io' || !location.pathname.startsWith('/jiazhenhong/')) return;

  const stats = document.createElement('div');
  stats.className = 'visitor-stats';
  stats.title = 'Visitor counts by country and total pageviews';
  stats.style.cssText = 'display:flex; padding:12px max(16px, (100% - 1120px) / 2) 20px; line-height:0;';
  stats.innerHTML = '<a href="https://info.flagcounter.com/KOxK"><img src="https://s05.flagcounter.com/count/KOxK/bg_FCFBF8/txt_5C6170/border_FCFBF8/columns_2/maxflags_4/viewers_0/labels_1/pageviews_1/flags_0/percent_0/" alt="Flag Counter" border="0"></a>';
  document.body.append(stats);
})();
