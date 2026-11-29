/*
 * share-card.js — Client-side Canvas generator for a shareable Preference Summary Card (PNG).
 * Displays top preference dimensions without bypassing the watermarked preview or HD paywall.
 */
(function () {
  'use strict';

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  window.downloadIdealShareCard = function (opts) {
    var canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    var ctx = canvas.getContext('2d');
    if (!ctx) return false;

    var grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.55, '#1e1b4b');
    grad.addColorStop(1, '#3b0764');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    roundRect(ctx, 72, 84, 936, 1182, 36);
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 114, 182, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#f472b6';
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('IDEAL TYPE FINDER · PLAIGROUND LAB', 124, 168);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(String(opts.title || 'Preference Profile'), 124, 248);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(String(opts.meta || ''), 124, 304);

    var traits = Array.isArray(opts.traits) ? opts.traits.slice(0, 5) : [];
    var y = 390;
    traits.forEach(function (item) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      roundRect(ctx, 124, y, 832, 118, 22);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(String(item.label || ''), 156, y + 50);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(String(item.dimension || ''), 156, y + 88);

      var pct = Math.max(0, Math.min(100, Number(item.liftPct || 0)));
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('+' + Math.round(pct) + '%', 920, y + 58);
      ctx.textAlign = 'left';

      ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
      roundRect(ctx, 520, y + 78, 400, 12, 6);
      ctx.fill();

      var barGrad = ctx.createLinearGradient(520, 0, 920, 0);
      barGrad.addColorStop(0, '#f472b6');
      barGrad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = barGrad;
      roundRect(ctx, 520, y + 78, Math.max(24, (Math.min(100, pct) / 100) * 400), 12, 6);
      ctx.fill();

      y += 142;
    });

    if (!traits.length) {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '30px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(String(opts.emptyText || 'Balanced taste profile'), 124, 460);
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = '24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('AI-generated preference summary · Try yours at:', 124, 1148);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('https://ideal-type.plaigroundlab.com/', 124, 1196);

    var a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'ideal-type-profile.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  };
})();
