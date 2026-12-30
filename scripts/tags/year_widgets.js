"use strict";

const { escapeHTML } = require("hexo-util");

/**
 * Minimal editorial timeline widget for Hexo + ShokaX
 * Tag: {% timeline %}
 * Line format: 月份 | 内容
 * Place in: scripts/tags/year_widgets.js
 */
hexo.extend.tag.register(
  "timeline",
  function (_args, content) {
    const rows = content
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split("|").map((s) => s.trim());
        const date = parts[0] || "";
        const text = parts.slice(1).join(" · ");
        return (
          `<li class="chronicle-row">` +
          `<span class="chronicle-date">${escapeHTML(date)}</span>` +
          `<span class="chronicle-text">${escapeHTML(text)}</span>` +
          `</li>`
        );
      })
      .join("");
    return `<ul class="chronicle-list">${rows}</ul>`;
  },
  { ends: true }
);
