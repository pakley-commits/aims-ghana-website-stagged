(function () {
  "use strict";

  var stats = document.querySelectorAll(".home-impact .impact-stat");
  if (!stats.length || !("IntersectionObserver" in window)) return;

  // Figures animate only as decoration. With reduced motion the markup's own
  // final values are left untouched.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var DURATION = 1400;

  function easeOutCubic(progress) {
    return 1 - Math.pow(1 - progress, 3);
  }

  function prepare(stat) {
    // The stat reads like "700+" or "33%": a run of digits with text either
    // side. Anything without digits is left alone.
    var text = stat.textContent;
    var match = text.match(/\d+/);
    if (!match) return null;

    return {
      el: stat,
      target: parseInt(match[0], 10),
      prefix: text.slice(0, match.index),
      suffix: text.slice(match.index + match[0].length),
      final: text
    };
  }

  function render(entry, value) {
    entry.el.textContent = entry.prefix + value + entry.suffix;
  }

  function run(entry) {
    var started = null;

    function step(timestamp) {
      if (started === null) started = timestamp;

      var progress = Math.min((timestamp - started) / DURATION, 1);
      render(entry, Math.round(easeOutCubic(progress) * entry.target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        // Restore the original string so any formatting survives the count.
        entry.el.textContent = entry.final;
      }
    }

    window.requestAnimationFrame(step);
  }

  var observer = new IntersectionObserver(
    function (entries, currentObserver) {
      entries.forEach(function (observed) {
        if (!observed.isIntersecting) return;

        currentObserver.unobserve(observed.target);
        run(observed.target.impactCounter);
      });
    },
    {
      threshold: 0.4
    }
  );

  Array.prototype.forEach.call(stats, function (stat) {
    var entry = prepare(stat);
    if (!entry) return;

    stat.impactCounter = entry;
    render(entry, 0);
    observer.observe(stat);
  });
})();
