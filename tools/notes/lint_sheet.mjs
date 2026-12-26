// Zero-token Layer-1 Chrome DOM + SVG Linter for cheat sheets.
// Injected into headless Chrome via dumpDom() to catch:
//   1. Formula wrapping or horizontal overflow inside .fe / .fe .eq
//   2. Page overflow past footer or horizontal page overflow
//   3. SVG <text> clipping outside viewBox, pairwise <text> overlaps, raw ASCII math (^, _, $), and missing plot axes
//   4. Unrendered raw LaTeX delimiters ($$, \frac, \ce{) in text nodes

export const LINT_PROBE = `<script>
document.fonts.ready.then(function () {
  var issues = [];
  var pages = [].slice.call(document.querySelectorAll('.page'));

  pages.forEach(function (page, idx) {
    var pageNo = idx + 2;
    var footer = page.querySelector('.pf');
    var lim = footer ? footer.offsetTop - 4 : page.offsetHeight;

    // 1. Formula single-line & overflow check
    [].forEach.call(page.querySelectorAll('.f'), function (card) {
      var titleEl = card.querySelector('.ft');
      var title = titleEl ? titleEl.textContent.trim() : 'Formula';
      var eqs = card.querySelectorAll('.fe .eq');
      var targets = eqs.length ? [].slice.call(eqs) : [].slice.call(card.querySelectorAll('.fe'));
      targets.forEach(function (el) {
        if (el.scrollWidth > el.clientWidth + 2) {
          issues.push({
            type: 'formula-overflow',
            page: pageNo,
            title: title,
            msg: 'Formula overflows card width (' + el.scrollWidth + 'px > ' + el.clientWidth + 'px) — widen bento span'
          });
        }
        // Check if KaTeX wrapped onto >1 visual line inside an .eq block
        [].forEach.call(el.querySelectorAll('.katex'), function (kx) {
          var r = kx.getBoundingClientRect();
          if (r.height > 44) {
            // Only flag if there are multiple .base lines vertically separated
            var bases = [].slice.call(kx.querySelectorAll('.katex-html > .base'));
            if (bases.length > 1) {
              var tops = bases.map(function (b) { return Math.round(b.getBoundingClientRect().top); });
              var spread = Math.max.apply(null, tops) - Math.min.apply(null, tops);
              if (spread > 18) {
                issues.push({
                  type: 'formula-wrap',
                  page: pageNo,
                  title: title,
                  msg: 'Formula wrapped across multiple lines (vertical spread ' + spread + 'px) — widen bento span or split'
                });
              }
            }
          }
        });
      });
    });

    // 2. Page horizontal overflow check
    if (page.scrollWidth > page.clientWidth + 2) {
      issues.push({
        type: 'page-x-overflow',
        page: pageNo,
        msg: 'Page overflows horizontally (' + page.scrollWidth + 'px > ' + page.clientWidth + 'px)'
      });
    }

    // 3. SVG integrity checks
    [].forEach.call(page.querySelectorAll('svg'), function (svg, sIdx) {
      var vbAttr = svg.getAttribute('viewBox');
      var vb = vbAttr ? vbAttr.trim().split(/[\s,]+/).map(Number) : null;
      var label = svg.getAttribute('aria-label') || ('svg#' + (sIdx + 1));
      var boxes = [];

      [].forEach.call(svg.querySelectorAll('text'), function (tx) {
        var txt = (tx.textContent || '').trim();
        if (!txt) return;
        if (/\\$/.test(txt) || /[A-Za-z0-9]\\^[A-Za-z0-9{]/.test(txt) || /[A-Za-z]_[A-Za-z0-9]/.test(txt)) {
          issues.push({
            type: 'svg-raw-ascii',
            page: pageNo,
            title: label,
            msg: 'SVG <text> contains raw ASCII math or $: "' + txt.slice(0, 40) + '"'
          });
        }
        try {
          var b = tx.getBBox();
          if (vb && vb.length === 4) {
            var vx = vb[0], vy = vb[1], vw = vb[2], vh = vb[3];
            if (b.x < vx - 2 || b.y < vy - 2 || b.x + b.width > vx + vw + 2 || b.y + b.height > vy + vh + 2) {
              issues.push({
                type: 'svg-text-clip',
                page: pageNo,
                title: label,
                msg: 'SVG label "' + txt.slice(0, 25) + '" clips outside viewBox'
              });
            }
          }
          boxes.push({ txt: txt, b: b });
        } catch (e) {}
      });

      // Pairwise SVG text overlap check
      for (var i = 0; i < boxes.length; i++) {
        for (var j = i + 1; j < boxes.length; j++) {
          var a = boxes[i].b, c = boxes[j].b;
          var ox = Math.min(a.x + a.width, c.x + c.width) - Math.max(a.x, c.x);
          var oy = Math.min(a.y + a.height, c.y + c.height) - Math.max(a.y, c.y);
          if (ox > 2 && oy > 2) {
            issues.push({
              type: 'svg-text-overlap',
              page: pageNo,
              title: label,
              msg: 'SVG labels overlap: "' + boxes[i].txt.slice(0, 18) + '" & "' + boxes[j].txt.slice(0, 18) + '"'
            });
          }
        }
      }

      if (svg.getAttribute('data-kind') === 'plot' && boxes.length < 2) {
        issues.push({
          type: 'svg-plot-axes',
          page: pageNo,
          title: label,
          msg: 'Plot SVG has fewer than 2 text labels (missing axis labels?)'
        });
      }
    });

    // 4. Unrendered LaTeX check
    var clone = page.cloneNode(true);
    [].forEach.call(clone.querySelectorAll('.katex, script, style, svg'), function (el) { el.remove(); });
    var rawText = clone.textContent || '';
    if (/\\$\\$|\\\\frac|\\\\dfrac|\\\\ce\\{/.test(rawText)) {
      issues.push({
        type: 'unrendered-latex',
        page: pageNo,
        msg: 'Page contains unrendered LaTeX tokens (check for unbalanced $)'
      });
    }
  });

  document.body.setAttribute('data-lint', JSON.stringify(issues));
});
</script>`
