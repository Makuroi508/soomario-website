// Tide's live record, in two parts: our Hyperliquid account (from the engine's public feed, results
// only) and the Binance account before it, which ended on 12 December 2026 and is kept as a file.
(function () {
  var FEED = 'https://engine.soomariostrategies.com/public/tide.json';
  function get(u) { return fetch(u, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); }
  function ok(d) { return d && d.metrics && typeof d.metrics.return_pct === 'number' && d.curve && d.trades ? d : null; }
  window.TideRecord = {
    pct: function (v, d) { return v == null || !isFinite(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d == null ? 1 : d) + '%'; },
    // the Hyperliquid record, or null while it is out of reach
    live: function () { return get(FEED).then(ok).catch(function () { return null; }); },
    // the finished Binance record; root is the way back to the site's root from the page
    binance: function (root) { return get((root || '') + 'dashboards/tide-binance.json'); }
  };
})();
