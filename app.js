/* Memory-augmented LLM QA — project pitch demo
 * Pure static renderer: reads window.PITCH_DATA (generated from data/pitch_data.json)
 * and renders a bilingual page with four interactive comparisons. No network access.
 */
(function () {
  "use strict";

  var D = window.PITCH_DATA;
  var app = document.getElementById("app");
  if (!D || !app) return;

  var state = { lang: "zh", w: {}, seen: {} };
  try {
    var saved = window.localStorage.getItem("pitch-lang");
    if (saved === "zh" || saved === "en") state.lang = saved;
  } catch (e) {
    /* storage may be unavailable on file:// */
  }
  var qm = /[?&]lang=(zh|en)\b/.exec(window.location.search || "");
  if (qm) state.lang = qm[1];

  var WIDGETS = {}; // id -> { def, parent }
  var MINUS = "\u2212";

  /* ------------------------------------------------------------------ icons */
  var ICONS = {
    pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 9.5h8M8 12.5h5"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    stairs: '<path d="M3 20h5v-5h5v-5h5V5h3"/><path d="M15 5h6v6" opacity=".55"/>',
    stamp: '<path d="M9.5 3h5l-1 7h-3l-1-7z"/><path d="M5 13h14v4H5z"/><path d="M4 21h16"/>',
    trend_down: '<path d="M3 6l7 7 4-4 7 7"/><path d="M21 11v5h-5"/>',
    gauge: '<path d="M4 17a8 8 0 1116 0"/><path d="M12 17l4.5-5"/><path d="M3 21h18"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 00-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 005.1-5.4l-2.4 2.4-2.6-.6-.6-2.6 2.4-2.4z"/>',
    hand: '<path d="M4 14h4l4 2h5a2 2 0 000-4h-4"/><path d="M8 18l2 2h7l4-5"/><path d="M14 4h6v6h-6z"/>',
    expand: '<rect x="3" y="13" width="8" height="8" rx="1.5"/><path d="M13 4h7v7"/><path d="M20 4l-8 8"/>',
    fork: '<path d="M4 12h6"/><path d="M10 12l4-6h5M10 12l4 6h5"/><path d="M17 3.5L19.5 6 17 8.5M17 15.5l2.5 2.5-2.5 2.5"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    pause: '<circle cx="12" cy="12" r="8.5"/><path d="M10 9v6M14 9v6"/>',
    loop: '<path d="M20 12a8 8 0 01-14 5.3"/><path d="M4 12a8 8 0 0114-5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/>',
    notebook: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    notebook_search: '<path d="M13 21H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v7"/><path d="M9 8h6M9 12h3"/><circle cx="17" cy="17" r="3"/><path d="M21 21l-1.8-1.8"/>',
    star: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3z"/>',
    chat_search: '<path d="M4 5h11v8H8l-4 3V5z"/><circle cx="17" cy="16" r="3"/><path d="M21 20l-1.8-1.8"/>',
    book: '<path d="M3 5h6a3 3 0 013 3v12a2 2 0 00-2-2H3V5z"/><path d="M21 5h-6a3 3 0 00-3 3v12a2 2 0 012-2h7V5z"/>',
    flask: '<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 001.3 2h11.4A1.5 1.5 0 0019 19l-5-10V3"/><path d="M7.5 15h9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>',
    clock: '<path d="M3 12a9 9 0 103-6.7"/><path d="M3 4v4h4"/><path d="M12 7v5l3 2"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8" r="1.5"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
  };

  function icon(name, cls) {
    var body = ICONS[name] || ICONS.info;
    return (
      '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body + "</svg>"
    );
  }

  function tile(name, tone) {
    return '<span class="icon-tile' + (tone ? " tone-" + tone : "") + '">' + icon(name) + "</span>";
  }

  /* ------------------------------------------------------------------ utils */
  function t(v) {
    if (v === null || v === undefined) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    var s = v[state.lang];
    return s === undefined ? "" : s;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function rich(v) {
    return esc(t(v))
      .replace(/\*\*(.+?)\*\*/g, '<strong class="hl">$1</strong>')
      .replace(/\[\[(.+?)\]\]/g, "<mark>$1</mark>");
  }

  function fill(str, map) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return map[k] !== undefined ? map[k] : "";
    });
  }

  function pct(v, total) {
    return ((v / total) * 100).toFixed(1) + "%";
  }

  function signed(n) {
    var s = Math.abs(n).toFixed(1);
    return n > 0 ? "+" + s : n < 0 ? MINUS + s : s;
  }

  function fmtInt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function pctW(v, max) {
    return Math.max(0, Math.min(100, (v / max) * 100)).toFixed(2) + "%";
  }

  function find(list, key) {
    return list.filter(function (x) {
      return x.key === key;
    })[0];
  }

  function arrow(dir) {
    if (dir === "up") return '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1.5 L8.5 6 H6 V8.5 H4 V6 H1.5 Z" fill="currentColor"/></svg>';
    return '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 8.5 L1.5 4 H4 V1.5 H6 V4 H8.5 Z" fill="currentColor"/></svg>';
  }

  function deltaChip(text, dir, tone) {
    return '<span class="delta tone-' + tone + '">' + arrow(dir) + esc(text) + "</span>";
  }

  function seg(id, key, current, options) {
    return (
      '<div class="seg" role="group">' +
      options
        .map(function (o) {
          return (
            '<button type="button" data-w="' + id + '" data-key="' + key + '" data-val="' + esc(o.key) + '" aria-pressed="' +
            (o.key === current ? "true" : "false") + '">' + (o.icon ? icon(o.icon, "icon-sm") : "") + "<span>" + esc(t(o.label)) + "</span></button>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function controlGroup(label, html) {
    return '<div class="control-group"><span class="control-label">' + esc(t(label)) + "</span>" + html + "</div>";
  }

  function countValue(v, max) {
    return '<span class="num">' + v + "/" + max + '</span><small class="num">' + pct(v, max) + "</small>";
  }

  function barRow(o) {
    return (
      '<div class="bar-row">' +
      '<div class="bar-label">' + o.label + "</div>" +
      '<div class="bar-track"><span class="bar-fill' + (o.tone ? " tone-" + o.tone : "") + '" data-k="' + o.k + '" style="--w:' + pctW(o.v, o.max) + '"></span></div>' +
      '<div class="bar-value">' + (o.value || countValue(o.v, o.max)) + "</div>" +
      "</div>"
    );
  }

  /* --------------------------------------------- animated DOM swap helpers */
  function zeroStyle(s) {
    return String(s || "").replace(/(--(?:w|h)\s*:\s*)[^;]+/g, "$10%");
  }

  function swap(container, html) {
    var prev = {};
    var nodes = container.querySelectorAll("[data-k]");
    for (var i = 0; i < nodes.length; i++) {
      prev[nodes[i].getAttribute("data-k")] = { style: nodes[i].getAttribute("style") || "", cls: nodes[i].getAttribute("class") || "" };
    }
    container.innerHTML = html;
    var targets = [];
    var fresh = container.querySelectorAll("[data-k]");
    for (var j = 0; j < fresh.length; j++) {
      var el = fresh[j];
      var target = { style: el.getAttribute("style") || "", cls: el.getAttribute("class") || "" };
      var from = prev[el.getAttribute("data-k")];
      if (from) {
        el.setAttribute("style", from.style);
        el.setAttribute("class", from.cls);
      } else {
        el.setAttribute("style", el.getAttribute("data-from") || zeroStyle(target.style));
      }
      targets.push([el, target]);
    }
    void container.offsetWidth;
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        targets.forEach(function (p) {
          p[0].setAttribute("style", p[1].style);
          p[0].setAttribute("class", p[1].cls);
        });
      });
    });
  }

  function replay(container) {
    var nodes = container.querySelectorAll("[data-k]");
    var targets = [];
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var s = el.getAttribute("style") || "";
      targets.push([el, s]);
      el.setAttribute("style", (el.getAttribute("data-from") || zeroStyle(s)) + ";transition:none");
    }
    void container.offsetWidth;
    window.requestAnimationFrame(function () {
      targets.forEach(function (p) {
        p[0].setAttribute("style", p[1]);
      });
    });
  }

  /* ---------------------------------------------------------- widget types */
  var R = {};

  /* Tabs container: one figure, several comparisons */
  R.tabs = {
    init: function (w) {
      return { tab: w.tabs[0].key };
    },
    parts: function (w, id, st) {
      var tab = find(w.tabs, st.tab);
      var innerId = id + "-" + tab.key;
      WIDGETS[innerId] = { def: tab.widget, parent: id };
      var p = parts(tab.widget, innerId);
      return {
        controls: controlGroup(D.ui.view, seg(id, "tab", st.tab, w.tabs)) + p.controls,
        canvas: (tab.widget.caption ? '<p class="tab-caption">' + esc(t(tab.widget.caption)) + "</p>" : "") + p.canvas,
        foot: p.foot
      };
    }
  };

  /* Step 1 · grading audit grid with a real example */
  R.grading = {
    init: function (w) {
      return { mode: w.modes[0].key };
    },
    controls: function (w, id, st) {
      return controlGroup(w.control_label, seg(id, "mode", st.mode, w.modes));
    },
    canvas: function (w, id, st) {
      var mode = find(w.modes, st.mode);
      var falseSet = {};
      for (var f = 0; f < w.false_pass; f++) {
        falseSet[Math.floor(((f + 0.5) * w.total) / w.false_pass + ((f * 7) % 5) - 2)] = true;
      }
      var cells = "";
      for (var i = 0; i < w.total; i++) cells += '<i class="' + (falseSet[i] ? "is-false" : "") + '" style="--d:' + (i % 30) + '"></i>';
      var grid =
        '<div class="waffle mode-' + st.mode + '" data-k="waffle" role="img" aria-label="' + esc(mode.big) + '">' + cells + "</div>" +
        '<div class="legend"><span><i></i>' + esc(t(w.legend_real)) + "</span>" +
        (st.mode === "grounded" ? '<span><i class="sw-false"></i>' + esc(t(w.legend_false)) + "</span>" : "") + "</div>";
      var readout =
        '<div class="readout"><div class="readout-title">' + esc(t(w.readout_title)) + "</div>" +
        '<div class="readout-big ' + (st.mode === "grounded" ? "neg" : "") + '">' + esc(mode.big) + "</div>" +
        '<p class="readout-text">' + esc(t(mode.text)) + "</p>" +
        (st.mode === "grounded" ? '<p class="note-line">' + icon("shield", "icon-sm") + " " + esc(t(w.audit)) + "</p>" : "") +
        "</div>";
      var sp = w.specimen;
      var specimen =
        '<div class="specimen"><div class="specimen-head">' + esc(t(sp.title)) + "</div>" +
        sp.rows
          .map(function (r) {
            return (
              '<div class="specimen-row"><div class="specimen-key">' + icon(r.icon, "icon-sm") + "<span>" + esc(t(r.key)) +
              '</span></div><div class="specimen-val">' + rich(r.val) + "</div></div>"
            );
          })
          .join("") +
        '<div class="specimen-row is-verdict"><div class="specimen-key">' + icon("shield", "icon-sm") + "<span>" + esc(t(w.control_label)) +
        '</span></div><div class="badge-row"><span class="badge ' + mode.verdict.tone + '" data-k="verdict">' + esc(t(mode.verdict.label)) + "</span></div></div>" +
        "</div>";
      return '<div class="waffle-wrap"><div>' + grid + "</div>" + readout + "</div>" + specimen;
    }
  };

  /* Step 1 · capacity bug */
  R.cap = {
    init: function (w) {
      return { mode: w["default"] };
    },
    controls: function (w, id, st) {
      return controlGroup(w.control_label, seg(id, "mode", st.mode, w.modes));
    },
    canvas: function (w, id, st) {
      var capX = pctW(w.cap, w.axis_max);
      var unit = t(w.unit);
      var rows = w.scenarios
        .map(function (s, i) {
          var v = s[st.mode];
          var over = v > w.cap;
          var ratio = over ? " · " + (v / w.cap).toFixed(2) + "×" : "";
          return (
            '<div class="cap-row"><div class="bar-label">' + esc(t(s.label)) + "</div>" +
            '<div class="cap-track"><span class="cap-fill' + (over ? " over" : "") + '" data-k="cap-' + i + '" style="--w:' + pctW(v, w.axis_max) +
            ";--cap-at:" + ((w.cap / v) * 100).toFixed(2) + '%"></span><span class="cap-line" style="--x:' + capX + '"></span>' +
            (i === 0 ? '<span class="cap-line-label" style="--x:' + capX + '">' + esc(t(w.cap_label)) + "</span>" : "") +
            '</div><div class="bar-value"><span class="num">' + fmtInt(v) + "</span><small>" + esc(unit) + esc(ratio) + "</small></div></div>"
          );
        })
        .join("");
      var r = w.results[st.mode];
      var cells =
        '<div class="result-flip">' +
        '<div class="flip-cell"><div class="readout-title">' + esc(t(w.improved_label)) + '</div><div class="readout-big rise">' + pct(r.improved, w.total) +
        '</div><p class="readout-text num">' + r.improved + "/" + w.total + "</p></div>" +
        '<div class="flip-cell"><div class="readout-title">' + esc(t(w.basic_label)) + '</div><div class="readout-big rise">' + pct(r.basic, w.total) +
        '</div><p class="readout-text num">' + r.basic + "/" + w.total + "</p></div>" +
        '<div class="flip-cell is-verdict"><div class="readout-title">' + esc(t(w.verdict_label)) + '</div><div class="readout-big rise">' + esc(r.delta) +
        '</div><p class="readout-text">' + esc(t(r.verdict)) + "</p></div></div>";
      var legend =
        '<div class="legend"><span><i style="background:var(--accent-2)"></i>' + esc(t(w.legend_len)) + '</span><span><i class="sw-neg"></i>' +
        esc(t(w.over_label)) + '</span><span><i class="sw-line"></i>' + esc(t(w.cap_label)) + "</span></div>";
      return '<div class="cap-chart" style="margin-top:18px">' + rows + "</div>" + legend + cells;
    },
    foot: function (w) {
      return esc(t(w.foot));
    }
  };

  /* Step 2 · fine-tuning vs lookup help */
  R.method_compare = {
    init: function (w) {
      return { opt: w["default"] };
    },
    canvas: function (w, id, st) {
      var cur = find(w.options, st.opt);
      var cards =
        '<div class="option-cards" role="group">' +
        w.options
          .map(function (o) {
            return (
              '<button type="button" class="option-card" data-w="' + id + '" data-key="opt" data-val="' + o.key + '" aria-pressed="' + (o.key === st.opt) + '">' +
              tile(o.icon, o.tone) + '<span class="opt-name">' + esc(t(o.name)) + '</span><span class="opt-desc">' + esc(t(o.desc)) + "</span></button>"
            );
          })
          .join("") +
        "</div>";
      var metrics =
        '<div class="metric-pair">' +
        w.metrics
          .map(function (m, mi) {
            return (
              '<div class="metric-col"><h4>' + esc(t(m.label)) + '</h4><p class="metric-sub">' + esc(t(m.sub)) + '</p><div class="mini-bars">' +
              w.options
                .map(function (o) {
                  var v = m.values[o.key];
                  var on = o.key === st.opt;
                  return (
                    '<div class="mini-bar' + (on ? " is-on" : "") + '"><span>' + esc(t(o.name)) + '</span><div class="bar-track"><span class="bar-fill tone-' +
                    (on ? o.tone : "muted") + '" data-k="m' + mi + "-" + o.key + '" style="--w:' + pctW(v, m.max) + '"></span></div><span class="bar-value">' +
                    countValue(v, m.max) + "</span></div>"
                  );
                })
                .join("") +
              "</div></div>"
            );
          })
          .join("") +
        "</div>";
      var verdict = '<div class="verdict-line tone-' + cur.tone + '">' + icon(cur.icon, "icon-sm") + "<span>" + esc(t(cur.verdict)) + "</span></div>";
      return cards + metrics + verdict;
    }
  };

  /* Step 2 · scaling the model vs looking things up for it */
  R.scale = {
    init: function (w) {
      return { store: w["default"] };
    },
    controls: function (w, id, st) {
      return controlGroup(w.control_label, seg(id, "store", st.store, w.stores));
    },
    canvas: function (w, id, st) {
      var s = find(w.stores, st.store);
      var total = w.total;
      var groups = s.models
        .map(function (m, i) {
          var d = ((m.help - m.self) / total) * 100;
          return (
            '<div class="model-group"><div class="model-group-head"><strong>' + esc(m.name) + "</strong>" +
            (m.lookups !== null ? '<span class="muted-chip">' + icon("search", "icon-xs") + esc(fill(t(w.lookups_label), { n: m.lookups })) + "</span>" : "") +
            deltaChip(signed(d) + " pp", "up", "pos") + "</div>" +
            barRow({ k: "s" + i + "a", label: esc(t(s.self_label)), v: m.self, max: total, tone: "muted" }) +
            barRow({ k: "s" + i + "b", label: esc(t(s.help_label)), v: m.help, max: total, tone: "pos" }) +
            "</div>"
          );
        })
        .join("");
      return '<div class="model-groups">' + groups + '</div><p class="verdict-line tone-pos">' + icon("expand", "icon-sm") + "<span>" + esc(t(s.note)) + "</span></p>";
    }
  };

  /* Step 3 · four-family reversal */
  function slopeSvg(m, total, w) {
    var top = 55;
    var y = function (v) {
      return (100 - (v / top) * 78).toFixed(1);
    };
    var up = m.assisted >= m.bare;
    var col = up ? "var(--pos)" : "var(--neg)";
    var y1 = y(m.bare);
    var y2 = y(m.assisted);
    return (
      '<svg class="slope" viewBox="0 0 200 124" aria-hidden="true">' +
      '<line class="sl-axis" x1="40" y1="14" x2="40" y2="104"/><line class="sl-axis" x1="160" y1="14" x2="160" y2="104"/>' +
      '<line class="sl-line" x1="40" y1="' + y1 + '" x2="160" y2="' + y2 + '" stroke="' + col + '"/>' +
      '<circle class="sl-dot" cx="40" cy="' + y1 + '" r="5" fill="var(--muted-bar)"/><circle class="sl-dot" cx="160" cy="' + y2 + '" r="5" fill="' + col + '"/>' +
      '<text x="40" y="' + (y1 - 10) + '" text-anchor="middle">' + pct(m.bare, total) + "</text>" +
      '<text x="160" y="' + (y2 - 10) + '" text-anchor="middle">' + pct(m.assisted, total) + "</text>" +
      '<text class="sl-cap" x="40" y="120" text-anchor="middle">' + esc(t(w.axis_left)) + "</text>" +
      '<text class="sl-cap" x="160" y="120" text-anchor="middle">' + esc(t(w.axis_right)) + "</text></svg>"
    );
  }

  function waffle44(v) {
    return (
      '<div class="split split-2">' +
      v.panels
        .map(function (ph) {
          var cells = [];
          ph.segments.forEach(function (sg) {
            for (var i = 0; i < sg.n; i++) cells.push('<i class="c-' + sg.tone + '" style="--d:' + (cells.length % 22) + '"></i>');
          });
          return (
            '<div class="readout"><div class="readout-title">' + esc(t(ph.label)) + '</div><div class="readout-big">' + esc(ph.big) + "</div>" +
            '<div class="waffle waffle-44" style="margin-top:12px">' + cells.join("") + '</div><div class="legend">' +
            ph.segments
              .map(function (sg) {
                return '<span><i class="sw-' + sg.tone + '"></i>' + esc(t(sg.label)) + " · " + sg.n + "</span>";
              })
              .join("") +
            "</div></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  R.reversal = {
    init: function (w) {
      return { view: w["default"] };
    },
    controls: function (w, id, st) {
      return controlGroup(w.control_label, seg(id, "view", st.view, w.views));
    },
    canvas: function (w, id, st) {
      var total = w.total;
      var cards =
        '<div class="family-grid">' +
        w.models
          .map(function (m) {
            var d = m.assisted - m.bare;
            var up = d >= 0;
            return (
              '<div class="family-card' + (m.focus ? " is-focus" : "") + '"><div class="fc-head">' + tile(m.icon, up ? "" : "neg") +
              '<div><div class="fc-name">' + esc(m.name) + '</div><div class="fc-type">' + esc(t(m.type)) + "</div></div></div>" +
              slopeSvg(m, total, w) +
              '<div class="fc-foot">' + deltaChip(signed((d / total) * 100) + " pp", up ? "up" : "down", up ? "pos" : "neg") + "<span>" + esc(t(m.foot)) + "</span></div></div>"
            );
          })
          .join("") +
        "</div>";
      var v = find(w.views, st.view);
      var panel;
      if (v.kind === "waffle") {
        panel = waffle44(v);
      } else {
        panel =
          '<div class="split split-2">' +
          v.groups
            .map(function (g, gi) {
              var d = g.rows[1].v - g.rows[0].v;
              var good = g.good === "up" ? d >= 0 : d <= 0;
              return (
                '<div class="readout"><div class="bar-group-title"><span>' + esc(t(g.title)) + "</span>" +
                deltaChip(signed((d / g.max) * 100) + " pp", d >= 0 ? "up" : "down", good ? "pos" : "neg") + '</div><div class="bars">' +
                g.rows
                  .map(function (r, ri) {
                    return barRow({ k: "r" + gi + "-" + ri, label: esc(t(r.label)), v: r.v, max: g.max, tone: r.tone });
                  })
                  .join("") +
                "</div></div>"
              );
            })
            .join("") +
          "</div>";
      }
      return cards + '<div class="zoom-panel">' + panel + '<p class="verdict-line tone-neg">' + icon("bolt", "icon-sm") + "<span>" + esc(t(v.note)) + "</span></p></div>";
    },
    foot: function (w) {
      return esc(t(w.foot));
    }
  };

  /* Step 4 · five-level ladder */
  R.ladder = {
    init: function (w) {
      return { view: w["default"] };
    },
    controls: function (w, id, st) {
      return controlGroup(w.control_label, seg(id, "view", st.view, w.views));
    },
    canvas: function (w, id, st) {
      var total = w.total;
      return (
        '<div class="ladder">' +
        w.levels
          .map(function (lv, i) {
            var cell;
            if (st.view === "acc") {
              cell =
                '<div class="bar-row"><div class="bar-track"><span class="bar-fill tone-' + lv.tone + '" data-k="ld' + i + '" style="--w:' + pctW(lv.v, total) +
                '"></span></div><div class="bar-value">' + countValue(lv.v, total) + "</div></div>";
            } else {
              cell =
                '<div class="req-grid">' +
                ["writer", "retrieval", "input"]
                  .map(function (k, j) {
                    var r = lv.req[k];
                    return (
                      '<div class="req' + (r.tone ? " tone-" + r.tone : "") + '" style="animation-delay:' + (i * 40 + j * 30) + 'ms"><b>' + esc(t(w.req_labels[k])) + "</b>" +
                      esc(t(r.text)) + "</div>"
                    );
                  })
                  .join("") +
                "</div>";
            }
            return (
              '<div class="ladder-row' + (lv.key ? " is-key" : "") + '">' + tile(lv.icon, lv.key ? "pos" : "") +
              '<div class="ladder-name">' + esc(t(lv.name)) + "<small>" + esc(t(lv.sub)) + '</small></div><div class="ladder-cell">' + cell + "</div></div>"
            );
          })
          .join("") +
        "</div>"
      );
    },
    foot: function (w) {
      return esc(t(w.foot));
    }
  };

  /* ------------------------------------------------------ widget lifecycle */
  function widgetState(id, w) {
    if (!state.w[id]) state.w[id] = R[w.type].init(w);
    return state.w[id];
  }

  function parts(w, id) {
    var r = R[w.type];
    var st = widgetState(id, w);
    if (r.parts) return r.parts(w, id, st);
    return {
      controls: r.controls ? r.controls(w, id, st) : "",
      canvas: r.canvas(w, id, st),
      foot: r.foot ? r.foot(w) : ""
    };
  }

  function renderFigure(w, id, label, step) {
    WIDGETS[id] = { def: w, parent: null };
    var p = parts(w, id);
    return (
      '<figure class="figure" id="' + id + '" data-wid="' + id + '">' +
      '<div class="figure-head">' + tile(step.icon, "accent") + '<div><div class="figure-kicker">' + esc(label) + '</div><h3 class="figure-title">' +
      esc(t(w.title)) + '</h3><p class="figure-caption">' + esc(t(w.caption)) + "</p></div></div>" +
      '<div class="figure-controls" data-slot="controls"' + (p.controls ? "" : " hidden") + ">" + p.controls + "</div>" +
      '<div class="figure-canvas" data-slot="canvas">' + p.canvas + "</div>" +
      '<div class="figure-foot" data-slot="foot"' + (p.foot ? "" : " hidden") + ">" + (p.foot ? icon("info", "icon-sm") + "<span>" + p.foot + "</span>" : "") + "</div>" +
      "</figure>"
    );
  }

  function updateFigure(id) {
    var entry = WIDGETS[id];
    while (entry && entry.parent) {
      id = entry.parent;
      entry = WIDGETS[id];
    }
    var fig = document.getElementById(id);
    if (!entry || !fig) return;
    var p = parts(entry.def, id);
    var c = fig.querySelector('[data-slot="controls"]');
    c.innerHTML = p.controls;
    c.hidden = !p.controls;
    swap(fig.querySelector('[data-slot="canvas"]'), p.canvas);
    var f = fig.querySelector('[data-slot="foot"]');
    f.innerHTML = p.foot ? icon("info", "icon-sm") + "<span>" + p.foot + "</span>" : "";
    f.hidden = !p.foot;
  }

  /* --------------------------------------------------------------- sections */
  function renderHero() {
    var H = D.hero;
    return (
      '<section class="hero" id="topic" data-nav="topic"><div class="wrap">' +
      '<span class="eyebrow">' + esc(t(H.eyebrow)) + "</span>" +
      '<h1 class="hero-title">' + esc(t(H.title)).replace(/\uff0c/, "\uff0c<br />") + "</h1>" +
      '<div class="hero-lede">' + H.lede.map(function (p) { return "<p>" + rich(p) + "</p>"; }).join("") + "</div>" +
      '<ol class="pipeline">' +
      H.pipeline
        .map(function (p, i) {
          return (
            '<li class="pipe-stage">' + tile(p.icon, "accent") + '<span class="pipe-idx">0' + (i + 1) + '</span><span class="pipe-name">' + esc(t(p.name)) +
            '</span><span class="pipe-desc">' + esc(t(p.desc)) + "</span></li>"
          );
        })
        .join("") +
      "</ol>" +
      '<div class="callouts-label">' + esc(t(H.callouts_label)) + "</div>" +
      '<div class="callouts">' +
      H.callouts
        .map(function (c) {
          return (
            '<div class="callout tone-' + c.tone + '">' + tile(c.icon, c.tone) + '<div class="callout-value">' + esc(c.value) + '</div><p class="callout-label">' +
            esc(t(c.label)) + "</p></div>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="hero-note">' + icon("info", "icon-sm") + "<span>" + esc(t(H.note)) + "</span></p>" +
      "</div></section>"
    );
  }

  function renderStep(s, idx) {
    var U = D.ui;
    var total = D.steps.length;
    var next = D.steps[idx + 1];
    var link = next
      ? '<a class="next-link" href="#' + next.id + '">' + esc(t(U.next)) + " · " + esc(t(next.nav)) + " →</a>"
      : '<a class="next-link" href="#future">' + esc(t(U.next)) + " · " + esc(t(D.future.title)) + " →</a>";
    return (
      '<section class="step" id="' + s.id + '" data-nav="' + s.id + '"><div class="wrap">' +
      '<div class="step-head">' + tile(s.icon, "ink") + '<div><div class="step-tag">' + esc(fill(t(U.step_label), { n: s.n })) + " / " + total + " · " + esc(t(s.nav)) + "</div>" +
      '<h2 class="step-title">' + esc(t(s.title)) + "</h2>" +
      '<p class="step-lead">' + rich(s.lead) + "</p></div></div>" +
      renderFigure(s.widget, s.id + "-fig", t(U.figure) + " " + s.n, s) +
      link +
      "</div></section>"
    );
  }

  function renderFuture() {
    var F = D.future;
    var N = D.footnote;
    return (
      '<section class="future" id="future" data-nav="future"><div class="wrap">' +
      '<h2 class="section-title">' + esc(t(F.title)) + "</h2>" +
      '<ol class="future-list">' +
      F.items
        .map(function (it) {
          return '<li class="future-item">' + tile(it.icon, "accent") + "<p>" + esc(t(it.text)) + "</p></li>";
        })
        .join("") +
      "</ol>" +
      '<details class="footnote" data-did="footnote"><summary>' + icon("info", "icon-sm") + "<span>" + esc(t(N.title)) + "</span></summary><ul>" +
      N.lines
        .map(function (l) {
          return "<li>" + esc(t(l)).replace(/(p\s*=\s*)?\d+(?:\.\d+)?e-\d+/g, '<span class="nowrap">$&</span>') + "</li>";
        })
        .join("") +
      "</ul></details>" +
      "</div></section>"
    );
  }

  function renderChrome() {
    var U = D.ui;
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t(D.meta.title);
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t(D.meta.description));
    var brand = document.getElementById("brand-text");
    if (brand) brand.textContent = t(U.brand);
    var nav = document.getElementById("stepnav");
    if (nav) {
      var items = [{ id: "topic", num: "00", label: t(U.nav_topic) }]
        .concat(D.steps.map(function (s) { return { id: s.id, num: "0" + s.n, label: t(s.nav) }; }))
        .concat([{ id: "future", num: "→", label: t(U.nav_future) }]);
      nav.innerHTML = items
        .map(function (it) {
          return '<a href="#' + it.id + '" data-target="' + it.id + '" title="' + esc(it.label) + '"><span class="nav-num">' + esc(it.num) + '</span><span class="nav-text">' + esc(it.label) + "</span></a>";
        })
        .join("");
    }
    var lang = document.getElementById("lang");
    if (lang) {
      lang.setAttribute("aria-label", t(U.lang_group_label));
      var btns = lang.querySelectorAll("button[data-lang]");
      for (var i = 0; i < btns.length; i++) btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-lang") === state.lang ? "true" : "false");
    }
    var fl = document.getElementById("footer-left");
    var fr = document.getElementById("footer-right");
    if (fl) fl.textContent = t(U.footer_left);
    if (fr) fr.textContent = t(U.footer_right);
  }

  function renderPage() {
    WIDGETS = {};
    renderChrome();
    app.innerHTML = renderHero() + D.steps.map(renderStep).join("") + renderFuture();
    observe();
  }

  /* ------------------------------------------------------- observers & nav */
  var navObserver = null;
  var figObserver = null;

  function observe() {
    if (!("IntersectionObserver" in window)) return;
    if (navObserver) navObserver.disconnect();
    if (figObserver) figObserver.disconnect();
    var visible = {};
    navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          visible[e.target.id] = e.isIntersecting ? e.intersectionRect.height : 0;
        });
        var best = null;
        var bestH = 0;
        Object.keys(visible).forEach(function (k) {
          if (visible[k] > bestH) {
            bestH = visible[k];
            best = k;
          }
        });
        if (best) setActiveNav(best);
      },
      { rootMargin: "-60px 0px -35% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );
    app.querySelectorAll("[data-nav]").forEach(function (s) {
      navObserver.observe(s);
    });
    figObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var id = e.target.getAttribute("data-wid");
          figObserver.unobserve(e.target);
          if (state.seen[id]) return;
          state.seen[id] = true;
          replay(e.target.querySelector('[data-slot="canvas"]'));
        });
      },
      { threshold: 0.2 }
    );
    app.querySelectorAll("[data-wid]").forEach(function (f) {
      if (!state.seen[f.getAttribute("data-wid")]) figObserver.observe(f);
    });
  }

  function setActiveNav(id) {
    document.querySelectorAll("#stepnav a").forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("data-target") === id);
    });
  }

  /* -------------------------------------------------------------- events */
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("button[data-w]") : null;
    if (btn) {
      var id = btn.getAttribute("data-w");
      var key = btn.getAttribute("data-key");
      var val = btn.getAttribute("data-val");
      var st = state.w[id];
      if (st && st[key] !== val) {
        st[key] = val;
        updateFigure(id);
      }
      return;
    }
    var lb = ev.target.closest ? ev.target.closest("button[data-lang]") : null;
    if (lb && lb.getAttribute("data-lang") !== state.lang) switchLang(lb.getAttribute("data-lang"));
  });

  function switchLang(lang) {
    var anchor = null;
    var offset = 0;
    var secs = app.querySelectorAll("[data-nav]");
    for (var i = 0; i < secs.length; i++) {
      var r = secs[i].getBoundingClientRect();
      if (r.bottom > 64) {
        anchor = secs[i].id;
        offset = r.top;
        break;
      }
    }
    var open = {};
    app.querySelectorAll("details[data-did]").forEach(function (d) {
      if (d.open) open[d.getAttribute("data-did")] = true;
    });
    state.lang = lang;
    try {
      window.localStorage.setItem("pitch-lang", lang);
    } catch (e) {
      /* ignore */
    }
    renderPage();
    app.querySelectorAll("details[data-did]").forEach(function (d) {
      if (open[d.getAttribute("data-did")]) d.open = true;
    });
    if (anchor) {
      var el = document.getElementById(anchor);
      if (el) jumpTo(window.pageYOffset + el.getBoundingClientRect().top - offset);
    }
  }

  function jumpTo(y) {
    var html = document.documentElement;
    var prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    html.style.scrollBehavior = prev;
  }

  var topbar = document.getElementById("topbar");
  function onScroll() {
    if (topbar) topbar.classList.toggle("is-scrolled", window.pageYOffset > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  renderPage();
  onScroll();

  // content is rendered by script, so honour a #section deep link after render
  if (window.location.hash && window.location.hash.length > 1) {
    var target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) {
      document.documentElement.style.scrollBehavior = "auto";
      target.scrollIntoView();
      document.documentElement.style.scrollBehavior = "";
    }
  }
})();
