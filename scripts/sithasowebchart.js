(function (global) {
  'use strict';
  const Chart = global.Chart;
  try { if (global.ChartZoom) Chart.register(global.ChartZoom); } catch (e) {}
  try { if (global.ChartAnnotation) Chart.register(global.ChartAnnotation); } catch (e) {}
  try { if (global.ChartDataLabels) Chart.register(global.ChartDataLabels); } catch (e) {}

  const CONSTANTS = {
    CHART_LINE: 0, CHART_COLUMN: 1, CHART_BAR: 2, CHART_PIE: 3,
    CHART_SCATTER: 4, CHART_BUBBLE: 5, CHART_RADAR: 6, CHART_COMBO: 7,
    CHART_CANDLE: 8, CHART_POLAR_AREA: 9, CHART_RADIAL: 10,
    SERIES_DEFAULT: -1, SERIES_LINE: 0, SERIES_BAR: 1, SERIES_SCATTER: 4,
    SERIES_BUBBLE: 5, SERIES_CANDLE: 8,
    LEGEND_AUTO: 0, LEGEND_SHOW: 1, LEGEND_HIDE: 2,
    LEGEND_RIGHT: 0, LEGEND_LEFT: 1, LEGEND_BOTTOM: 2, LEGEND_TOP: 3,
    LEGEND_FORM_DEFAULT: 0, LEGEND_FORM_SQUARE: 1, LEGEND_FORM_CIRCLE: 2, LEGEND_FORM_LINE: 3,
    LEGEND_ORIENT_AUTO: 0, LEGEND_ORIENT_HORIZONTAL: 1, LEGEND_ORIENT_VERTICAL: 2,
    LEGEND_DIR_AUTO: 0, LEGEND_DIR_LEFT_TO_RIGHT: 1, LEGEND_DIR_RIGHT_TO_LEFT: 2,
    RING_CAP_BUTT: 0, RING_CAP_ROUND: 1,
    MODE_LINEAR: 0, MODE_STEPPED: 1, MODE_CUBIC_BEZIER: 2, MODE_HORIZONTAL_BEZIER: 3,
    SHAPE_SQUARE: 0, SHAPE_CIRCLE: 1, SHAPE_TRIANGLE: 2, SHAPE_CROSS: 3,
    SHAPE_X: 4, SHAPE_CHEVRON_UP: 5, SHAPE_CHEVRON_DOWN: 6,
    XAXIS_BOTTOM: 0, XAXIS_TOP: 1, XAXIS_BOTH_SIDED: 2, XAXIS_TOP_INSIDE: 3, XAXIS_BOTTOM_INSIDE: 4,
    AXIS_LEFT: 0, AXIS_RIGHT: 1,
    YLABEL_OUTSIDE: 0, YLABEL_INSIDE: 1,
    YTITLE_TOP: 0, YTITLE_LEFT: 1, YTITLE_RIGHT: 2,
    VALUE_POS_INSIDE: 0, VALUE_POS_OUTSIDE: 1,
    VALUE_ALIGN_LEFT: 0, VALUE_ALIGN_CENTER: 1, VALUE_ALIGN_RIGHT: 2,
    TITLE_ALIGN_LEFT: 0, TITLE_ALIGN_CENTER: 1, TITLE_ALIGN_RIGHT: 2,
    BAR_CORNER_ALL: 0, BAR_CORNER_TIP: 1, BAR_CORNER_NONE: 2,
    LIMIT_LINE_POS_LEFT_TOP: 0, LIMIT_LINE_POS_LEFT_BOTTOM: 1,
    LIMIT_LINE_POS_RIGHT_TOP: 2, LIMIT_LINE_POS_RIGHT_BOTTOM: 3,
    HIGHLIGHT_SPAN_FULL: 0, HIGHLIGHT_SPAN_TO_ENTRY: 1, HIGHLIGHT_SPAN_FROM_ENTRY: 2,
    THEME_DEFAULT: 0, THEME_NIGHTFALL: 1, THEME_NIGHTFALL_DARK: 2,
    THEME_MATERIAL: 3, THEME_PASTEL: 4, THEME_CYBERPUNK: 5, THEME_LIBERTY: 6,
    NIGHTFALL_ACCENT: 0xFF2FB4B6, NIGHTFALL_CORAL: 0xFFF97066, NIGHTFALL_AMBER: 0xFFF5B041,
    NIGHTFALL_VIOLET: 0xFF8B7CF6, NIGHTFALL_GREEN: 0xFF5DD39E, NIGHTFALL_CARD: 0xFFFFFFFF,
    NIGHTFALL_TEXT: 0xFF0F172A, NIGHTFALL_MUTED: 0xFF64748B, NIGHTFALL_GRID: 0xFFE2E8F0,
    NIGHTFALL_TRACK: 0xFFEEF2F7,
    EASING_LINEAR: 0, EASING_EASE_IN_QUAD: 1, EASING_EASE_OUT_QUAD: 2, EASING_EASE_IN_OUT_QUAD: 3,
    EASING_EASE_IN_CUBIC: 4, EASING_EASE_OUT_CUBIC: 5, EASING_EASE_IN_OUT_CUBIC: 6,
    EASING_EASE_IN_QUART: 7, EASING_EASE_OUT_QUART: 8, EASING_EASE_IN_OUT_QUART: 9,
    EASING_EASE_IN_SINE: 10, EASING_EASE_OUT_SINE: 11, EASING_EASE_IN_OUT_SINE: 12,
    EASING_EASE_IN_EXPO: 13, EASING_EASE_OUT_EXPO: 14, EASING_EASE_IN_OUT_EXPO: 15,
    EASING_EASE_IN_CIRC: 16, EASING_EASE_OUT_CIRC: 17, EASING_EASE_IN_OUT_CIRC: 18,
    EASING_EASE_IN_ELASTIC: 19, EASING_EASE_OUT_ELASTIC: 20, EASING_EASE_IN_OUT_ELASTIC: 21,
    EASING_EASE_IN_BACK: 22, EASING_EASE_OUT_BACK: 23, EASING_EASE_IN_OUT_BACK: 24,
    EASING_EASE_IN_BOUNCE: 25, EASING_EASE_OUT_BOUNCE: 26, EASING_EASE_IN_OUT_BOUNCE: 27,
    GESTURE_NONE: 0, GESTURE_DRAG: 1, GESTURE_X_ZOOM: 2, GESTURE_Y_ZOOM: 3,
    GESTURE_PINCH_ZOOM: 4, GESTURE_ROTATE: 5, GESTURE_SINGLE_TAP: 6,
    GESTURE_DOUBLE_TAP: 7, GESTURE_LONG_PRESS: 8, GESTURE_FLING: 9
  };

  const EASING_NAMES = [
    'linear', 'easeInQuad', 'easeOutQuad', 'easeInOutQuad',
    'easeInCubic', 'easeOutCubic', 'easeInOutCubic',
    'easeInQuart', 'easeOutQuart', 'easeInOutQuart',
    'easeInSine', 'easeOutSine', 'easeInOutSine',
    'easeInExpo', 'easeOutExpo', 'easeInOutExpo',
    'easeInCirc', 'easeOutCirc', 'easeInOutCirc',
    'easeInElastic', 'easeOutElastic', 'easeInOutElastic',
    'easeInBack', 'easeOutBack', 'easeInOutBack',
    'easeInBounce', 'easeOutBounce', 'easeInOutBounce'
  ];

  const TYPE_MAP = {
    0: 'line', 1: 'bar', 2: 'bar', 3: 'pie', 4: 'scatter',
    5: 'bubble', 6: 'radar', 7: 'bar', 8: 'candlestick', 9: 'polarArea', 10: 'radialGauge'
  };

  const DEFAULT_PALETTE = [
    0xFF4285F4, 0xFFEA4335, 0xFF34A853, 0xFFFBBC05,
    0xFFAB47BC, 0xFF00ACC1, 0xFFFF7043, 0xFF795548
  ];

  function toColor(c, overrideAlpha) {
    if (typeof c === 'number') {
      let a = (c >>> 24) & 255, r = (c >>> 16) & 255, g = (c >>> 8) & 255, b = c & 255;
      if (overrideAlpha !== undefined) a = overrideAlpha;
      return 'rgba(' + r + ',' + g + ',' + b + ',' + (a / 255).toFixed(3) + ')';
    }
    if (typeof c === 'string') {
      if (/^#[0-9a-f]{8}$/i.test(c)) {
        const a = overrideAlpha !== undefined ? overrideAlpha : parseInt(c.slice(1, 3), 16);
        const r = parseInt(c.slice(3, 5), 16), g = parseInt(c.slice(5, 7), 16), b = parseInt(c.slice(7, 9), 16);
        return 'rgba(' + r + ',' + g + ',' + b + ',' + (a / 255).toFixed(3) + ')';
      }
      if (overrideAlpha !== undefined) {
        if (c.startsWith('#') && c.length === 7) {
          const r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5, 7), 16);
          return 'rgba(' + r + ',' + g + ',' + b + ',' + (overrideAlpha / 255).toFixed(3) + ')';
        }
        if (c.startsWith('rgba(')) return c.replace(/[\d.]+\)$/, (overrideAlpha / 255).toFixed(3) + ')');
        if (c.startsWith('rgb(')) return c.replace('rgb(', 'rgba(').replace(')', ',' + (overrideAlpha / 255).toFixed(3) + ')');
      }
      return c;
    }
    return c || '#4285F4';
  }

  function lightenRgba(c, fraction) {
    const str = toColor(c);
    const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return str;
    const r = Math.min(255, Math.round(+m[1] + (255 - +m[1]) * fraction));
    const g = Math.min(255, Math.round(+m[2] + (255 - +m[2]) * fraction));
    const b = Math.min(255, Math.round(+m[3] + (255 - +m[3]) * fraction));
    const a = m[4] !== undefined ? m[4] : '1';
    return `rgba(${r},${g},${b},${a})`;
  }

  function formatNumber(value, prefix, suffix, decimals, thousands) {
    const num = Number(value);
    if (!isFinite(num)) return String(value ?? '');
    let places = (decimals !== undefined && decimals !== null) ? decimals : -1;
    if (places < 0) places = (Math.abs(num - Math.round(num)) < 1e-6) ? 0 : 2;
    if (places > 8) places = 8;
    let body = num.toFixed(places);
    if (thousands) {
      const parts = body.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      body = parts.join('.');
    }
    return (prefix || '') + body + (suffix || '');
  }

  function pickDef(val, fb) { return (val !== undefined && val !== null) ? val : fb; }
  function clampNum(val, min, max) { const n = Number(val); return isFinite(n) ? Math.max(min, Math.min(max, n)) : min; }
  function angleInSweepDeg(ang, arcStart, arcSweep) {
    if (arcSweep >= 359.99) return true;
    if (arcSweep <= 0) return false;
    const rel = (((ang - arcStart) % 360) + 360) % 360;
    return rel <= arcSweep;
  }
  function fillRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2));
    if (rad <= 0) { ctx.fillRect(x, y, w, h); return; }
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, rad);
    else {
      ctx.moveTo(x + rad, y);
      ctx.arcTo(x + w, y, x + w, y + h, rad);
      ctx.arcTo(x + w, y + h, x, y + h, rad);
      ctx.arcTo(x, y + h, x, y, rad);
      ctx.arcTo(x, y, x + w, y, rad);
      ctx.closePath();
    }
    ctx.fill();
  }
  function isAutoMinVal(v) { return v === null || v === undefined || Number(v) <= -999998; }
  function isAutoMaxVal(v) { return v === null || v === undefined || Number(v) >= 999998; }
  function roundToNextSignificant(number) {
    if (!isFinite(number) || number === 0) return 0;
    const d = Math.ceil(Math.log10(Math.abs(number)));
    const pw = 1 - Math.trunc(d);
    const magnitude = Math.pow(10, pw);
    const shifted = Math.round(number * magnitude);
    return shifted / magnitude;
  }
  function computeMpAxisTicks(yMin, yMax, labelCount, forceLabels, granEnabled, gran) {
    const range = Math.abs(yMax - yMin);
    if (!labelCount || range <= 0 || !isFinite(range)) return [];
    if (forceLabels) {
      let interval = range / Math.max(1, labelCount - 1);
      let count = labelCount;
      if (granEnabled && gran > 0 && interval < gran) {
        interval = gran;
        count = Math.floor(range / interval) + 1;
      }
      const out = [];
      for (let i = 0; i < count && i < 64; i++) {
        let v = yMin + i * interval;
        if (Math.abs(v) < 1e-9) v = 0;
        out.push({ value: v });
      }
      return out;
    }
    const rawInterval = range / labelCount;
    let interval = roundToNextSignificant(rawInterval);
    if (granEnabled && gran > 0 && interval < gran) interval = gran;
    if (interval <= 0 || !isFinite(interval)) return [{ value: yMin }];
    const magPow = Math.trunc(Math.log10(interval));
    const intervalMagnitude = roundToNextSignificant(Math.pow(10, magPow));
    const intervalSigDigit = intervalMagnitude > 0 ? Math.trunc(interval / intervalMagnitude) : 0;
    if (intervalSigDigit > 5) {
      const tenMag = Math.floor(10 * intervalMagnitude);
      if (tenMag !== 0) interval = tenMag;
    }
    const first = interval === 0 ? 0 : Math.ceil((yMin / interval) - 1e-9) * interval;
    const last = interval === 0 ? 0 : Math.floor((yMax / interval) + 1e-9) * interval;
    const out = [];
    if (interval !== 0 && last >= first) {
      const steps = Math.round((last - first) / interval);
      for (let i = 0; i <= steps && i < 64; i++) {
        let v = first + i * interval;
        if (Math.abs(v) < 1e-9) v = 0;
        out.push({ value: v });
      }
    }
    if (out.length === 0) out.push({ value: Math.abs(first) < 1e-9 ? 0 : first });
    return out;
  }
  function computeRadarAxisTicks(yMin, yMax, labelCount, forceLabels, granEnabled, gran) {
    const out = computeMpAxisTicks(yMin, yMax, labelCount, forceLabels, granEnabled, gran);
    if (!forceLabels && out.length >= 1) {
      const step = out.length >= 2 ? (out[1].value - out[0].value) : Math.max(1, roundToNextSignificant(Math.abs(yMax - yMin) / Math.max(1, labelCount)));
      let nextV = out[out.length - 1].value + step;
      if (Math.abs(nextV) < 1e-9) nextV = 0;
      out.push({ value: nextV });
    }
    return out;
  }
  function toDoubleClean(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    const s = String(v ?? '').trim().replace(/,/g, '');
    const n = parseFloat(s);
    return isFinite(n) ? n : 0;
  }
  function parseColorList(v) {
    if (v === null || v === undefined) return null;
    if (Array.isArray(v)) return v.length ? v.slice() : null;
    const parts = String(v).split(/[|,]/).map(s => s.trim()).filter(Boolean);
    return parts.length ? parts.map(p => (/^(0x|#)/i.test(p) ? p : (/^-?\d+$/.test(p) ? Number(p) : p))) : null;
  }
  function toLabelStrings(v) {
    if (v === null || v === undefined) return [];
    if (Array.isArray(v)) return v.filter(x => x !== null && x !== undefined).map(x => String(x));
    const s = String(v).trim();
    return s ? s.split(',').map(p => p.trim()) : [];
  }

  const _chevronCache = {};
  function getChevronCanvas(kind, size, color) {
    const key = `${kind}_${size}_${color}`;
    if (_chevronCache[key]) return _chevronCache[key];
    if (typeof document === 'undefined') return 'triangle';
    const c = document.createElement('canvas');
    const s = Math.max(10, Math.round(size * 2));
    c.width = s; c.height = s;
    const ctx = c.getContext('2d');
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, s * 0.16);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (kind === 'chevron_up') {
      ctx.moveTo(s * 0.2, s * 0.68);
      ctx.lineTo(s * 0.5, s * 0.3);
      ctx.lineTo(s * 0.8, s * 0.68);
    } else {
      ctx.moveTo(s * 0.2, s * 0.32);
      ctx.lineTo(s * 0.5, s * 0.7);
      ctx.lineTo(s * 0.8, s * 0.32);
    }
    ctx.stroke();
    _chevronCache[key] = c;
    return c;
  }

  function resolvePointStyle(shape, size, color) {
    if (shape === undefined || shape === null || shape === '') return 'circle';
    if (typeof shape === 'number') {
      const byId = ['rect', 'circle', 'triangle', 'cross', 'crossRot', 'chevron_up', 'chevron_down'];
      const mapped = byId[shape] || 'circle';
      if (mapped === 'chevron_up' || mapped === 'chevron_down') return getChevronCanvas(mapped, size || 8, color || '#4285F4');
      return mapped;
    }
    const s = String(shape).trim().toLowerCase();
    if (s === 'square' || s === 'rect') return 'rect';
    if (s === 'triangle') return 'triangle';
    if (s === 'cross') return 'cross';
    if (s === 'x' || s === 'crossrot') return 'crossRot';
    if (s === 'chevron_up' || s === 'chevronup') return getChevronCanvas('chevron_up', size || 8, color || '#4285F4');
    if (s === 'chevron_down' || s === 'chevrondown') return getChevronCanvas('chevron_down', size || 8, color || '#4285F4');
    return 'circle';
  }

  function isUnsetRotAngle(a) {
    return a === null || a === undefined || Number.isNaN(a) || Number(a) <= -999000;
  }
  function resolveRotAngleWeb(a, chartType) {
    if (!isUnsetRotAngle(a)) return Number(a);
    return (chartType === 10) ? 0 : 270;
  }
  function resolveMinOffsetWeb(v, chartType) {
    if (v !== null && v !== undefined && !Number.isNaN(v) && Number(v) >= 0) return Number(v);
    const isPieRadar = (chartType === 3 || chartType === 6 || chartType === 9 || chartType === 10);
    return isPieRadar ? 0 : 15;
  }

  // ---- Candlestick custom Chart.js element & controller ----
  class CandlestickElement extends (Chart.Element || Object) {
    constructor(cfg) { super(); this.options = (cfg && cfg.options) || CandlestickElement.defaults || {}; }
    inRange(mouseX, mouseY) {
      if (this.x === undefined) return false;
      const half = Math.max(6, (this.w || 16) / 2);
      const top = Math.min(this.high, this.low, this.open, this.close);
      const bot = Math.max(this.high, this.low, this.open, this.close);
      return mouseX >= this.x - half && mouseX <= this.x + half && mouseY >= top - 4 && mouseY <= bot + 4;
    }
    inXRange(mouseX) { return Math.abs(mouseX - this.x) <= Math.max(6, (this.w || 16) / 2); }
    inYRange(mouseY) {
      const top = Math.min(this.high, this.low, this.open, this.close);
      const bot = Math.max(this.high, this.low, this.open, this.close);
      return mouseY >= top - 4 && mouseY <= bot + 4;
    }
    getCenterPoint() { return { x: this.x, y: (this.open + this.close) / 2 }; }
    tooltipPosition() { return { x: this.x, y: (this.open + this.close) / 2 }; }
    draw(ctx) {
      const { open, high, low, close, x, w, isUp, isNeutral, color: elemColor } = this;
      if (x === undefined || open === undefined || close === undefined || high === undefined || low === undefined) return;
      const opt = this.options || CandlestickElement.defaults;
      const optColor = elemColor || (opt && opt.color) || CandlestickElement.defaults.color;
      const color = isNeutral ? (optColor.neutral || optColor.up) : (isUp ? optColor.up : optColor.down);
      const borderColor = isNeutral ? (optColor.neutral || optColor.upBorder) : (isUp ? optColor.upBorder : optColor.downBorder);
      const shadowColor = optColor.shadow || (opt.shadowColorSameAsCandle ? borderColor : (optColor.base || borderColor));
      const showShadow = opt.showShadow !== false;
      const shadowWidth = opt.shadowWidth || opt.wickWidth || 2;
      const borderWidth = opt.borderWidth !== undefined ? opt.borderWidth : shadowWidth;
      const bodyWidth = Math.max(2, w || 20);
      const left = x - bodyWidth / 2;
      const bodyTop = Math.min(open, close);
      const bodyBottom = Math.max(open, close);
      const bodyHeight = Math.max(2, bodyBottom - bodyTop);
      const fillUp = opt.increasingFill !== undefined ? opt.increasingFill : false;

      ctx.save();
      if (showShadow) {
        ctx.strokeStyle = shadowColor;
        ctx.lineWidth = shadowWidth;
        ctx.beginPath();
        if (isUp && !isNeutral && !fillUp && opt.showCandleBar !== false) {
          ctx.moveTo(x, high);
          ctx.lineTo(x, bodyTop);
          ctx.moveTo(x, bodyBottom);
          ctx.lineTo(x, low);
        } else {
          ctx.moveTo(x, high);
          ctx.lineTo(x, low);
        }
        ctx.stroke();
      }
      if (opt.showCandleBar !== false) {
        ctx.lineWidth = borderWidth;
        if (isUp && !isNeutral) {
          if (fillUp) {
            ctx.fillStyle = color;
            ctx.fillRect(left, bodyTop, bodyWidth, bodyHeight);
          }
          ctx.strokeStyle = borderColor;
          ctx.strokeRect(left, bodyTop, bodyWidth, bodyHeight);
        } else if (!isNeutral || opt.decreasingFill !== false) {
          ctx.fillStyle = color;
          ctx.fillRect(left, bodyTop, bodyWidth, bodyHeight);
        } else {
          ctx.strokeStyle = borderColor;
          ctx.strokeRect(left, bodyTop, bodyWidth, bodyHeight);
        }
      }
      ctx.restore();
    }
  }
  CandlestickElement.id = 'candlestick';
  CandlestickElement.defaults = {
    color: { up: '#8CEAFF', down: '#8CEAFF', upBorder: '#8CEAFF', downBorder: '#8CEAFF', neutral: '#8CEAFF', shadow: null, base: '#8CEAFF' },
    borderWidth: 1.5, wickWidth: 1.5, showShadow: true, shadowWidth: 1.5, increasingFill: false, showCandleBar: true, shadowColorSameAsCandle: false
  };

  class CandlestickController extends Chart.BarController {
    getStyle(index) {
      const ds = this.getDataset();
      const item = (ds && ds.data) ? ds.data[index] : null;
      const c = (ds && ds.color) || CandlestickElement.defaults.color;
      const col = item && (item.c > item.o) ? (c.up || c.base || '#2E7D32') : ((item && item.c < item.o) ? (c.down || c.base || '#C62828') : (c.neutral || c.base || '#F5B041'));
      return { backgroundColor: col, borderColor: col, borderWidth: ds.borderWidth || 1.5 };
    }
    parseObjectData(meta, data, start, count) {
      const { yScale } = meta;
      const parsed = new Array(count);
      for (let i = 0; i < count; i++) {
        const item = data[i + start];
        parsed[i] = {
          x: i + start,
          y: yScale.parse(item.c !== undefined ? item.c : (item.close !== undefined ? item.close : item.y), i + start)
        };
      }
      return parsed;
    }
    getMinMax(scale, canStack) {
      if (scale.axis === 'y') {
        const dataset = this.getDataset();
        const data = (dataset && dataset.data) || [];
        if (!data.length) return { min: 0, max: 1 };
        let min = Number.POSITIVE_INFINITY, max = Number.NEGATIVE_INFINITY;
        for (let i = 0; i < data.length; i++) {
          const d = data[i];
          if (!d) continue;
          const low = d.l !== undefined ? d.l : (d.low !== undefined ? d.low : d.y);
          const high = d.h !== undefined ? d.h : (d.high !== undefined ? d.high : d.y);
          if (low !== undefined && !isNaN(low)) min = Math.min(min, low);
          if (high !== undefined && !isNaN(high)) max = Math.max(max, high);
        }
        if (min === Number.POSITIVE_INFINITY) return { min: 0, max: 1 };
        const pad = (max - min) * 0.1 || 5;
        return { min: Math.floor(min - pad), max: Math.ceil(max + pad) };
      }
      return super.getMinMax(scale, canStack);
    }
    updateElements(elements, start, count, mode) {
      const ruler = this._getRuler();
      const { xScale, yScale } = this._cachedMeta;
      const dataset = this.getDataset();
      const datasetColor = dataset.color || CandlestickElement.defaults.color;
      const bodyWidthRatio = dataset.bodyWidth || 0.8;
      for (let i = start; i < start + count; i++) {
        const item = dataset.data[i];
        if (!item) continue;
        const o = item.o !== undefined ? item.o : item.open;
        const h = item.h !== undefined ? item.h : item.high;
        const l = item.l !== undefined ? item.l : item.low;
        const c = item.c !== undefined ? item.c : item.close;
        const x = (item.x !== undefined) ? xScale.getPixelForValue(item.x) : xScale.getPixelForValue(i);
        const high = yScale.getPixelForValue(h);
        const low = yScale.getPixelForValue(l);
        const open = yScale.getPixelForValue(o);
        const close = yScale.getPixelForValue(c);
        const slotCount = (xScale && xScale.max !== undefined && xScale.min !== undefined && xScale.max >= xScale.min)
          ? (xScale.max - xScale.min + 1)
          : ((xScale && xScale.ticks && xScale.ticks.length > 0) ? xScale.ticks.length : Math.max(1, dataset.data.length));
        const slotW = (ruler && ruler.categorySpacing) ? ruler.categorySpacing : ((xScale && xScale.right > xScale.left) ? ((xScale.right - xScale.left) / Math.max(1, slotCount)) : ((ruler && ruler.width) || 30));
        const w = Math.max(2, slotW * bodyWidthRatio);
        const isUp = c > o;
        const isNeutral = Math.abs(c - o) < 1e-6;
        const options = Object.assign({}, this.resolveDataElementOptions(i, mode), {
          increasingFill: dataset.increasingFill,
          showShadow: dataset.showShadow,
          shadowWidth: dataset.shadowWidth,
          showCandleBar: dataset.showCandleBar,
          shadowColorSameAsCandle: !!dataset.shadowColorSameAsCandle
        });
        this.updateElement(elements[i], i, {
          x, w, high, low, open, close, isUp, isNeutral, color: datasetColor, options
        }, mode);
      }
    }
  }
  CandlestickController.id = 'candlestick';
  CandlestickController.defaults = Object.assign({}, Chart.BarController.defaults, {
    dataElementType: 'candlestick',
    dataElementOptions: CandlestickElement.defaults,
    categoryPercentage: 1.0,
    barPercentage: 1.0
  });
  Chart.register(CandlestickController, CandlestickElement);

  // ---- Radial Gauge Controller (mirrors Java RadialChartRenderer) ----
  const _imageCache = {};
  function getLoadedImage(src, onLoadCb) {
    if (!src) return null;
    if (typeof src !== 'string') return src;
    const resolved = src.includes('/') ? src : ('assets/' + src);
    if (_imageCache[resolved]) {
      const cached = _imageCache[resolved];
      if (!cached._loaded && onLoadCb && cached._cbs) cached._cbs.push(onLoadCb);
      return cached;
    }
    if (typeof Image === 'undefined') return null;
    const img = new Image();
    img._loaded = false;
    img._cbs = onLoadCb ? [onLoadCb] : [];
    img.onload = () => {
      img._loaded = true;
      const list = img._cbs.splice(0);
      list.forEach(fn => { try { fn(); } catch (e) {} });
    };
    img.src = resolved;
    _imageCache[resolved] = img;
    return img;
  }

  function radialMetrics(outerR, n, widthDip, gapDip, innerBound) {
    let w = Math.max(1, widthDip || 16);
    let g = Math.max(0, gapDip !== undefined ? gapDip : 8);
    const total = n * (w + g) - g;
    const avail = Math.max(1, innerBound > 0 ? Math.max(1, outerR - innerBound) : outerR * 0.95);
    if (total > avail && total > 0) {
      const scale = avail / total;
      w *= scale;
      g *= scale;
    }
    return [w, g];
  }

  function computeRadialRingLayout(chart, spec) {
    const ca = chart.chartArea;
    if (!ca) return null;
    const count = chart.data.datasets.length;
    if (count === 0) return null;
    const cx = (ca.left + ca.right) / 2;
    const cy = (ca.top + ca.bottom) / 2;
    const outerR = Math.max(10, Math.min(ca.right - ca.left, ca.bottom - ca.top) * 0.465);
    const dp = 1.85;
    const [w, g] = radialMetrics(outerR, count, (spec.ringWidth || 16) * dp, (spec.ringGap !== undefined ? spec.ringGap : 8) * dp, (spec.innerRadius || 0) * dp);
    const maxAngleDeg = (spec.maxAngle > 0) ? spec.maxAngle : 360;
    const maxVal = (spec.maxValue > 0) ? spec.maxValue : 100;
    const rotDeg = spec.rotationAngle || 0;
    const startRad = ((rotDeg - 90) * Math.PI) / 180;
    const maxSweepRad = (maxAngleDeg * Math.PI) / 180;
    return { cx, cy, outerR, w, g, maxAngleDeg, maxVal, rotDeg, startRad, maxSweepRad, count, dp };
  }

  class RadialGaugeController extends Chart.DoughnutController {
    updateElements(elements, start, count, mode) {
      super.updateElements(elements, start, count, mode);
      const chart = this.chart;
      const spec = chart.options._b4xRadial;
      if (!spec) return;
      const lay = computeRadialRingLayout(chart, spec);
      if (!lay || !elements || !elements[0]) return;
      const di = this.index;
      const ds = chart.data.datasets[di];
      let val = Number((ds && ds.data && ds.data[0]) || 0);
      if (val < 0) val = 0;
      if (val > lay.maxVal) val = lay.maxVal;
      const ringR = lay.outerR - di * (lay.w + lay.g) - lay.w / 2;
      const sweepRad = (val / lay.maxVal) * lay.maxSweepRad;
      this.updateElement(elements[0], 0, {
        x: lay.cx,
        y: lay.cy,
        innerRadius: Math.max(0, ringR - lay.w / 2),
        outerRadius: Math.max(0, ringR + lay.w / 2),
        startAngle: lay.startRad,
        endAngle: lay.startRad + sweepRad,
        circumference: sweepRad,
        options: this.resolveDataElementOptions(0, mode)
      }, mode);
    }
    draw() {
      const chart = this.chart;
      const spec = chart.options._b4xRadial;
      if (!spec) return super.draw();
      if (this.index !== 0) return;
      const ctx = chart.ctx;
      const lay = computeRadialRingLayout(chart, spec);
      if (!lay) return;
      const { cx, cy, outerR, w, g, startRad, maxSweepRad, maxVal, count, dp } = lay;
      const dashed = spec.radialDashed && spec.ringDashLength > 0 && spec.ringDashSpace > 0;
      const cap = (spec.ringLineCap === 0) ? 'butt' : 'round';

      const ringValues = [];
      const ringLabels = [];
      const ringColors = [];
      let minProg = 1;

      ctx.save();
      for (let i = 0; i < count; i++) {
        const ds = chart.data.datasets[i];
        let val = Number((ds.data && ds.data[0]) || 0);
        if (val < 0) val = 0;
        if (val > maxVal) val = maxVal;
        const ringR = outerR - i * (w + g) - w / 2;
        if (ringR <= 0) continue;

        const baseColor = ds._baseColor || '#4285F4';
        ringValues.push(val);
        ringLabels.push(ds.label || '');
        ringColors.push(baseColor);

        // Background track arc
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = toColor(ds._rawColor || baseColor, 0x2E);
        ctx.lineWidth = w;
        ctx.lineCap = cap;
        ctx.arc(cx, cy, ringR, startRad, startRad + maxSweepRad);
        ctx.stroke();
        ctx.restore();

        // Value arc (uses interpolated arc element circumference when animating)
        const targetSweep = (val / maxVal) * maxSweepRad;
        const arcEl = chart.getDatasetMeta(i)?.data?.[0];
        const sweepRad = (arcEl && arcEl.circumference !== undefined) ? arcEl.circumference : targetSweep;
        if (targetSweep > 0.001) minProg = Math.min(minProg, sweepRad / targetSweep);
        if (sweepRad > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.lineWidth = w;
          ctx.lineCap = dashed ? 'butt' : cap;
          if (dashed) {
            ctx.setLineDash([spec.ringDashLength * dp, spec.ringDashSpace * dp]);
          }
          if (spec.ringGradient) {
            const x1 = cx + ringR * Math.cos(startRad);
            const y1 = cy + ringR * Math.sin(startRad);
            const x2 = cx + ringR * Math.cos(startRad + sweepRad);
            const y2 = cy + ringR * Math.sin(startRad + sweepRad);
            const grad = ctx.createLinearGradient(x1, y1, x2, y2);
            grad.addColorStop(0, baseColor);
            grad.addColorStop(1, lightenRgba(baseColor, 0.35));
            ctx.strokeStyle = grad;
          } else {
            ctx.strokeStyle = baseColor;
          }
          ctx.arc(cx, cy, ringR, startRad, startRad + sweepRad);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Ring end labels (top-left right-aligned stacked block; shifts outside occupied top-left ring sectors)
      if (spec.ringEndLabels && minProg >= 0.99) {
        const userPx = (spec.valueFontSize > 0 ? spec.valueFontSize : 16) * 1.4;
        let labelPx = Math.min(userPx, Math.max(w * 0.85, 8 * dp));
        ctx.save();
        ctx.font = `600 ${labelPx}px sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'right';
        const lineH = w + g;
        const topY = cy - outerR;
        const texts = ringValues.map((v, idx) => ringLabels[idx] ? `${ringLabels[idx]}:  ${Math.round(v)}%` : `${Math.round(v)}%`);
        const capPadDeg = (spec.ringLineCap === 0) ? 0 : (Math.atan2(w * 0.5, Math.max(1, outerR)) * 180) / Math.PI;
        const startDeg = ((((lay.rotDeg || 0) - 90) % 360) + 360) % 360;
        const defaultAnchorX = cx - w / 2 - 8 * dp;
        const marginLeft = 8 * dp;
        const outerEnvR = outerR + 4 * dp;
        const rowAnchorX = [];
        let minAvailW = Infinity;
        for (let i = 0; i < texts.length; i++) {
          const rTop = topY + i * lineH;
          const rBot = rTop + lineH;
          let anchorX = defaultAnchorX;
          let occupied = false;
          const probeYs = [rTop, (rTop + rBot) * 0.5, rBot];
          for (let p = 0; p < probeYs.length; p++) {
            const dy = probeYs[p] - cy;
            if (dy <= 0 && Math.abs(dy) <= outerEnvR) {
              const dx = -Math.sqrt(Math.max(0, outerEnvR * outerEnvR - dy * dy));
              let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
              if (ang < 0) ang += 360;
              if (angleInSweepDeg(ang, startDeg - capPadDeg, lay.maxAngleDeg + 2 * capPadDeg)) {
                occupied = true;
                break;
              }
            }
          }
          if (occupied) {
            const dyClosest = Math.min(Math.abs(rTop - cy), Math.abs(rBot - cy));
            if (dyClosest < outerEnvR) {
              const ringLeftX = cx - Math.sqrt(Math.max(0, outerEnvR * outerEnvR - dyClosest * dyClosest));
              anchorX = Math.min(defaultAnchorX, ringLeftX - 8 * dp);
            }
          }
          rowAnchorX.push(anchorX);
          minAvailW = Math.min(minAvailW, anchorX - marginLeft);
        }
        let maxW = Math.max(...texts.map(t => ctx.measureText(t).width), 0);
        if (minAvailW > 0 && maxW > minAvailW) {
          labelPx = Math.max(8 * dp, labelPx * (minAvailW / maxW));
          ctx.font = `600 ${labelPx}px sans-serif`;
        }
        for (let i = 0; i < texts.length; i++) {
          ctx.fillStyle = spec.valueTextColor ? toColor(spec.valueTextColor) : ringColors[i];
          const tw = ctx.measureText(texts[i]).width;
          const anchorX = Math.max(marginLeft + tw, rowAnchorX[i]);
          const yPos = topY + labelPx * 0.55 + i * lineH;
          if (spec.valueAngle) {
            ctx.save();
            ctx.translate(anchorX, yPos);
            ctx.rotate((spec.valueAngle * Math.PI) / 180);
            ctx.fillText(texts[i], 0, 0);
            ctx.restore();
          } else {
            ctx.fillText(texts[i], anchorX, yPos);
          }
        }
        ctx.restore();
      }

      // Ring center image
      if (spec.ringCenterImage && spec.ringCenterImageSize > 0) {
        const img = getLoadedImage(spec.ringCenterImage, () => {
          if (chart && chart.ctx && chart.canvas && !chart._destroyed) chart.draw();
        });
        if (img && img._loaded) {
          const innerR = Math.max(0, outerR - count * (w + g));
          let imgPx = spec.ringCenterImageSize * dp;
          const maxPx = innerR * 2 * 0.92;
          if (maxPx > 0 && imgPx > maxPx) imgPx = maxPx;
          if (imgPx > 0) {
            ctx.drawImage(img, cx - imgPx / 2, cy - imgPx / 2, imgPx, imgPx);
          }
        }
      }
      ctx.restore();
    }
  }
  RadialGaugeController.id = 'radialGauge';
  RadialGaugeController.defaults = Object.assign({}, Chart.DoughnutController.defaults, { dataElementType: 'arc' });
  Chart.register(RadialGaugeController);

  // ---- Polar Area Custom Controller (equal slice angles, variable radius, hole, corner radius, padAngle, gradient, web) ----
  function buildPolarSectorPath(ctx, cx, cy, innerRadius, sliceRadius, startRad, sweepRad, cornerRadPx) {
    ctx.beginPath();
    if (sweepRad >= Math.PI * 1.995) {
      ctx.arc(cx, cy, sliceRadius, 0, Math.PI * 2, false);
      if (innerRadius > 0) ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2, true);
      ctx.closePath();
      return;
    }
    const radialDepth = sliceRadius - innerRadius;
    let r = cornerRadPx || 0;
    if (r > radialDepth * 0.45) r = radialDepth * 0.45;
    const maxArcLen = sliceRadius * sweepRad;
    if (r > maxArcLen * 0.45) r = maxArcLen * 0.45;
    if (r > 1 && sweepRad > 0.035) {
      const dtheta = r / sliceRadius;
      const endRad = startRad + sweepRad;
      const rBeforeOuter = sliceRadius - r;
      if (innerRadius > 0) {
        ctx.moveTo(cx + innerRadius * Math.cos(startRad), cy + innerRadius * Math.sin(startRad));
      } else {
        ctx.moveTo(cx, cy);
      }
      ctx.lineTo(cx + rBeforeOuter * Math.cos(startRad), cy + rBeforeOuter * Math.sin(startRad));
      const c1x = cx + sliceRadius * Math.cos(startRad);
      const c1y = cy + sliceRadius * Math.sin(startRad);
      const aStart = startRad + dtheta;
      ctx.quadraticCurveTo(c1x, c1y, cx + sliceRadius * Math.cos(aStart), cy + sliceRadius * Math.sin(aStart));
      const arcSweep = sweepRad - 2 * dtheta;
      if (arcSweep > 0.002) {
        ctx.arc(cx, cy, sliceRadius, aStart, aStart + arcSweep, false);
      }
      const c2x = cx + sliceRadius * Math.cos(endRad);
      const c2y = cy + sliceRadius * Math.sin(endRad);
      ctx.quadraticCurveTo(c2x, c2y, cx + rBeforeOuter * Math.cos(endRad), cy + rBeforeOuter * Math.sin(endRad));
      if (innerRadius > 0) {
        ctx.lineTo(cx + innerRadius * Math.cos(endRad), cy + innerRadius * Math.sin(endRad));
        ctx.arc(cx, cy, innerRadius, endRad, startRad, true);
      } else {
        ctx.lineTo(cx, cy);
      }
      ctx.closePath();
    } else {
      ctx.arc(cx, cy, sliceRadius, startRad, startRad + sweepRad, false);
      if (innerRadius > 0) {
        ctx.arc(cx, cy, innerRadius, startRad + sweepRad, startRad, true);
      } else {
        ctx.lineTo(cx, cy);
      }
      ctx.closePath();
    }
  }

  function computePolarLayout(chart, spec) {
    const ca = chart.chartArea;
    const ds = chart.data.datasets[0];
    if (!ca || !ds || !ds.data || ds.data.length === 0) return null;
    const count = ds.data.length;
    const cx = (ca.left + ca.right) / 2;
    const cy = (ca.top + ca.bottom) / 2;
    const maxRadius = Math.max(10, Math.min(ca.right - ca.left, ca.bottom - ca.top) * 0.45);
    const holePct = spec.isDonut ? (spec.holeRadius > 1 ? spec.holeRadius / 100 : spec.holeRadius) : 0;
    const innerRadius = maxRadius * holePct;
    let maxVal = 0, totalVal = 0;
    for (let i = 0; i < count; i++) {
      const v = Math.abs(Number(ds.data[i]) || 0);
      totalVal += v;
      if (v > maxVal) maxVal = v;
    }
    if (maxVal <= 1e-4) maxVal = 1;
    if (totalVal <= 1e-4) totalVal = 1;
    const rotDeg = resolveRotAngleWeb(spec.rotationAngle, 9);
    const rotRad = (rotDeg * Math.PI) / 180;
    const stepDeg = 360 / count;
    let spaceDeg = 0;
    if (spec.padAngle > 0) spaceDeg = spec.padAngle;
    else if (spec.sliceSpace > 0 && maxRadius > 0) spaceDeg = (spec.sliceSpace / (maxRadius * 0.7)) * (180 / Math.PI);
    if (spaceDeg > stepDeg * 0.5) spaceDeg = stepDeg * 0.5;
    return { ca, ds, count, cx, cy, maxRadius, innerRadius, maxVal, totalVal, rotRad, stepRad: (stepDeg * Math.PI) / 180, spaceRad: (spaceDeg * Math.PI) / 180 };
  }

  class B4XPolarAreaController extends Chart.DoughnutController {
    updateElements(elements, start, count, mode) {
      super.updateElements(elements, start, count, mode);
      const chart = this.chart;
      const spec = chart.options._b4xPolar;
      if (!spec) return;
      const lay = computePolarLayout(chart, spec);
      if (!lay || !elements) return;
      for (let j = start; j < start + count && j < elements.length; j++) {
        const val = Math.abs(Number(lay.ds.data[j]) || 0);
        const hiddenZero = (val <= 1e-4 && spec.ignoreZero);
        const sliceR = hiddenZero ? lay.innerRadius : Math.max(lay.innerRadius, lay.innerRadius + (lay.maxRadius - lay.innerRadius) * (val / lay.maxVal));
        const st = lay.rotRad + j * lay.stepRad + lay.spaceRad / 2;
        const sw = hiddenZero ? 0 : Math.max(0.01, lay.stepRad - lay.spaceRad);
        this.updateElement(elements[j], j, {
          x: lay.cx,
          y: lay.cy,
          innerRadius: lay.innerRadius,
          outerRadius: sliceR,
          startAngle: st,
          endAngle: st + sw,
          circumference: sw,
          options: this.resolveDataElementOptions(j, mode)
        }, mode);
      }
    }
    draw() {
      const chart = this.chart;
      const spec = chart.options._b4xPolar;
      if (!spec) return super.draw();
      const lay = computePolarLayout(chart, spec);
      if (!lay) return;
      const { ds, count, cx, cy, maxRadius, innerRadius, maxVal, totalVal, rotRad, stepRad, spaceRad } = lay;
      const ctx = chart.ctx;
      const meta = chart.getDatasetMeta(0);

      ctx.save();
      // Web rings & spokes
      if (spec.drawWebEnabled) {
        ctx.save();
        const wAlpha = spec.webAlpha !== undefined ? spec.webAlpha : 150;
        ctx.strokeStyle = spec.webColor ? toColor(spec.webColor, wAlpha) : `rgba(122,122,122,${(wAlpha / 255).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.2, pickDef(spec.webLineWidth, 1.5));
        for (let r = 1; r <= 4; r++) {
          const rr = innerRadius + (maxRadius - innerRadius) * (r / 4);
          ctx.beginPath();
          ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let j = 0; j < count; j++) {
          const ang = rotRad + (j * 2 * Math.PI) / count;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * innerRadius, cy + Math.sin(ang) * innerRadius);
          ctx.lineTo(cx + Math.cos(ang) * maxRadius, cy + Math.sin(ang) * maxRadius);
          ctx.stroke();
        }
        ctx.restore();
      }

      const cornerRad = spec.sliceCornerRadius > 0 ? spec.sliceCornerRadius : (spec.drawRoundedSlices ? 8 : 0);

      for (let j = 0; j < count; j++) {
        const val = Math.abs(Number(ds.data[j]) || 0);
        if (val <= 1e-4 && spec.ignoreZero) continue;
        const el = meta && meta.data && meta.data[j];
        const sliceR = (el && el.outerRadius > 0) ? el.outerRadius : Math.max(innerRadius, innerRadius + (maxRadius - innerRadius) * (val / maxVal));
        const inR = (el && el.innerRadius !== undefined) ? el.innerRadius : innerRadius;
        const start = (el && el.startAngle !== undefined) ? el.startAngle : (rotRad + j * stepRad + spaceRad / 2);
        const sweep = (el && el.circumference !== undefined) ? el.circumference : Math.max(0.01, stepRad - spaceRad);
        if (sweep <= 0.001) continue;

        ctx.save();
        buildPolarSectorPath(ctx, cx, cy, inR, sliceR, start, sweep, cornerRad * 1.4);
        const baseCol = (ds.backgroundColor && ds.backgroundColor[j]) || '#4285F4';
        if (spec.sliceGradient) {
          const mid = start + sweep / 2;
          const x1 = cx + Math.cos(mid) * inR;
          const y1 = cy + Math.sin(mid) * inR;
          const x2 = cx + Math.cos(mid) * sliceR;
          const y2 = cy + Math.sin(mid) * sliceR;
          const g = ctx.createLinearGradient(x1, y1, x2, y2);
          g.addColorStop(0, lightenRgba(baseCol, 0.35));
          g.addColorStop(1, baseCol);
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = baseCol;
        }
        ctx.fill();
        ctx.restore();

        // Centered entry labels / values
        const drawLabels = !!spec.drawEntryLabels;
        const drawValues = !!spec.drawValues;
        if (drawLabels || drawValues) {
          const mid = start + sweep / 2;
          const anchorR = inR > 0 ? inR + (sliceR - inR) * 0.52 : sliceR * 0.58;
          const lx = cx + Math.cos(mid) * anchorR;
          const ly = cy + Math.sin(mid) * anchorR;
          const label = (chart.data.labels && chart.data.labels[j]) || '';
          const dispVal = spec.usePercentValues ? (val / totalVal) * 100 : val;
          const valText = formatNumber(dispVal, spec.axisPrefix, spec.axisSuffix, spec.decimals, spec.thousandSeparator) + (spec.usePercentValues ? '%' : '');
          const fontSize = Math.max(10, spec.valueFontSize || 11);
          ctx.save();
          if (spec.valueAngle) {
            ctx.translate(lx, ly);
            ctx.rotate((spec.valueAngle * Math.PI) / 180);
            ctx.translate(-lx, -ly);
          }
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `600 ${fontSize}px sans-serif`;
          if (drawLabels && label && drawValues) {
            ctx.fillStyle = spec.entryLabelColor ? toColor(spec.entryLabelColor) : '#FFFFFF';
            ctx.fillText(label, lx, ly - fontSize * 0.55);
            ctx.fillStyle = spec.valueTextColor ? toColor(spec.valueTextColor) : '#FFFFFF';
            ctx.fillText(valText, lx, ly + fontSize * 0.55);
          } else if (drawLabels && label) {
            ctx.fillStyle = spec.entryLabelColor ? toColor(spec.entryLabelColor) : '#FFFFFF';
            ctx.fillText(label, lx, ly);
          } else if (drawValues) {
            ctx.fillStyle = spec.valueTextColor ? toColor(spec.valueTextColor) : '#FFFFFF';
            ctx.fillText(valText, lx, ly);
          }
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }
  B4XPolarAreaController.id = 'b4xPolarArea';
  B4XPolarAreaController.defaults = Object.assign({}, Chart.DoughnutController.defaults, { dataElementType: 'arc' });
  Chart.register(B4XPolarAreaController);

  // ---- Shared B4X Chart Plugins (Chrome, Bar shadows, Stacked gaps, Dashed grid, Radar halo, Pie outside leaders & inside labels, Center text) ----
  function drawCustomGridLines(chart, s) {
    const { ctx, chartArea, scales } = chart;
    if (!chartArea || !scales || !s.drawGrid) return;
    const isHoriz = s.chartType === 2;
    const drawVerticalScaleGrid = isHoriz ? !!s.drawYGrid : !!s.drawXGrid;
    const drawHorizontalScaleGrid = isHoriz ? !!s.drawXGrid : !!s.drawYGrid;
    if (!drawVerticalScaleGrid && !drawHorizontalScaleGrid) return;
    ctx.save();
    ctx.strokeStyle = (s.gridColor && s.gridColor !== 0) ? toColor(s.gridColor) : '#888888';
    ctx.lineWidth = Math.max(0.2, pickDef(s.gridLineWidth, 0.5) * 1.5);
    if (s.drawDashedGrid) {
      ctx.setLineDash([Math.max(1, pickDef(s.gridDashLength, 10)), Math.max(1, pickDef(s.gridDashSpace, 5))]);
    }
    if (drawVerticalScaleGrid && scales.x && scales.x.ticks) {
      scales.x.ticks.forEach((_, idx) => {
        const px = scales.x.getPixelForTick(idx);
        if (px >= chartArea.left - 0.5 && px <= chartArea.right + 0.5) {
          ctx.beginPath();
          ctx.moveTo(px, chartArea.top);
          ctx.lineTo(px, chartArea.bottom);
          ctx.stroke();
        }
      });
    }
    if (drawHorizontalScaleGrid && scales.y && scales.y.ticks) {
      scales.y.ticks.forEach((_, idx) => {
        const py = scales.y.getPixelForTick(idx);
        if (py >= chartArea.top - 0.5 && py <= chartArea.bottom + 0.5) {
          ctx.beginPath();
          ctx.moveTo(chartArea.left, py);
          ctx.lineTo(chartArea.right, py);
          ctx.stroke();
        }
      });
    }
    ctx.restore();
  }

  function applyStackedBarGaps(chart, s) {
    if (!s.hasStacks || !(s.effStackGap > 0)) return;
    const isHoriz = s.chartType === 2;
    const halfGap = s.effStackGap / 2;
    chart.data.datasets.forEach((ds, di) => {
      if (!ds._isStackedSegment) return;
      const meta = chart.getDatasetMeta(di);
      if (!meta || meta.hidden || !meta.data) return;
      meta.data.forEach(bar => {
        if (!bar) return;
        bar._b4xPre = { x: bar.x, y: bar.y, base: bar.base };
        if (isHoriz) {
          const x0 = bar.x;
          const b0 = bar.base;
          const w = Math.abs(x0 - b0);
          if (w > 1) {
            const g = Math.min(halfGap, w * 0.4);
            const sign = x0 >= b0 ? 1 : -1;
            bar.base = b0 + sign * g;
            bar.x = x0 - sign * g;
          }
        } else {
          const y0 = bar.y;
          const b0 = bar.base;
          const h = Math.abs(y0 - b0);
          if (h > 1) {
            const g = Math.min(halfGap, h * 0.4);
            const sign = b0 >= y0 ? 1 : -1; // y increases downward; base is lower on screen
            bar.base = b0 - sign * g;
            bar.y = y0 + sign * g;
          }
        }
      });
    });
  }

  function restoreStackedBarGaps(chart, s) {
    if (!s.hasStacks || !(s.effStackGap > 0)) return;
    chart.data.datasets.forEach((ds, di) => {
      if (!ds._isStackedSegment) return;
      const meta = chart.getDatasetMeta(di);
      if (!meta || !meta.data) return;
      meta.data.forEach(bar => {
        if (!bar || !bar._b4xPre) return;
        bar.x = bar._b4xPre.x;
        bar.y = bar._b4xPre.y;
        bar.base = bar._b4xPre.base;
        delete bar._b4xPre;
      });
    });
  }

  function drawPieRoundedSlices(chart, meta, s) {
    const arcs = (meta && meta.data) || [];
    const ds = chart.data.datasets[0];
    if (!arcs.length || !ds) return false;
    let visibleCount = 0;
    for (let i = 0; i < arcs.length; i++) {
      if (arcs[i] && arcs[i].circumference > 0.0001) visibleCount++;
    }
    if (visibleCount <= 0) return false;
    const gapPx = s.effPieSliceSpace > 0 ? s.effPieSliceSpace * 1.65 : 0;
    const rev = !!s.roundedSlicesReversed;
    const ctx = chart.ctx;
    ctx.save();
    for (let j = 0; j < arcs.length; j++) {
      const a = arcs[j];
      if (!a || a.circumference <= 0.0001 || !(a.outerRadius > a.innerRadius)) continue;
      const cx = a.x, cy = a.y, r = a.outerRadius, inR = a.innerRadius;
      const col = (ds._pieColors && ds._pieColors[j]) || (Array.isArray(ds.backgroundColor) ? ds.backgroundColor[j] : ds.backgroundColor) || '#2FB4B6';
      ctx.fillStyle = col;
      ctx.beginPath();
      if (visibleCount === 1 || a.circumference >= Math.PI * 1.999) {
        ctx.arc(cx, cy, r, 0, Math.PI * 2, false);
        if (inR > 0) ctx.arc(cx, cy, inR, Math.PI * 2, 0, true);
        ctx.closePath();
        ctx.fill();
        continue;
      }
      const capR = (r - inR) / 2;
      const midR = (r + inR) / 2;
      const halfGapOut = gapPx > 0 ? Math.min(a.circumference * 0.4, (gapPx / r) / 2) : 0;
      const halfGapIn = (gapPx > 0 && inR > 0) ? Math.min(a.circumference * 0.4, (gapPx / inR) / 2) : 0;
      const startOut = a.startAngle + halfGapOut;
      const endOut = Math.max(startOut + 0.001, a.endAngle - halfGapOut);
      const startIn = a.startAngle + halfGapIn;
      const endIn = Math.max(startIn + 0.001, a.endAngle - halfGapIn);
      const sx = cx + midR * Math.cos(startOut);
      const sy = cy + midR * Math.sin(startOut);
      const ex = cx + midR * Math.cos(endIn);
      const ey = cy + midR * Math.sin(endIn);
      ctx.arc(sx, sy, capR, startOut + Math.PI, startOut, !rev);
      ctx.arc(cx, cy, r, startOut, endOut, false);
      ctx.arc(ex, ey, capR, endIn, endIn + Math.PI, rev);
      ctx.arc(cx, cy, inR, endIn, startIn, true);
      ctx.closePath();
      ctx.fill();
    }
    if (gapPx <= 0 && visibleCount > 1) {
      for (let j = 0; j < arcs.length; j++) {
        const a = arcs[j];
        if (!a || a.circumference <= 0.0001 || !(a.outerRadius > a.innerRadius)) continue;
        const capR = (a.outerRadius - a.innerRadius) / 2;
        const midR = (a.outerRadius + a.innerRadius) / 2;
        const capAng = rev ? a.startAngle : a.endAngle;
        ctx.fillStyle = (ds._pieColors && ds._pieColors[j]) || '#2FB4B6';
        ctx.beginPath();
        ctx.arc(a.x + midR * Math.cos(capAng), a.y + midR * Math.sin(capAng), capR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    return true;
  }

  function drawPieCustomSlices(chart, meta, s) {
    const arcs = (meta && meta.data) || [];
    const ds = chart.data.datasets[0];
    if (!arcs.length || !ds) return false;
    const ctx = chart.ctx;
    ctx.save();
    for (let j = 0; j < arcs.length; j++) {
      const a = arcs[j];
      if (!a || a.circumference <= 0.0001 || !(a.outerRadius > 0)) continue;
      const cx = a.x, cy = a.y, sliceR = a.outerRadius, inR = a.innerRadius || 0;
      let spaceRad = 0;
      if (s.padAngle > 0) {
        spaceRad = (s.padAngle * Math.PI) / 180;
      } else if (s.effPieSliceSpace > 0 && sliceR > 0) {
        spaceRad = (s.effPieSliceSpace * 1.65) / (sliceR * 0.7);
      }
      if (spaceRad > a.circumference * 0.5) spaceRad = a.circumference * 0.5;
      const start = a.startAngle + spaceRad / 2;
      const sweep = Math.max(0.005, a.circumference - spaceRad);
      const cornerRadPx = s.sliceCornerRadius > 0 ? s.sliceCornerRadius * 1.55 : (s.drawRoundedSlices ? 12 : 0);
      buildPolarSectorPath(ctx, cx, cy, inR, sliceR, start, sweep, cornerRadPx);
      const baseCol = (ds._pieColors && ds._pieColors[j]) || (Array.isArray(ds.backgroundColor) ? ds.backgroundColor[j] : ds.backgroundColor) || '#4285F4';
      if (s.sliceGradient) {
        const mid = start + sweep / 2;
        const x1 = cx + Math.cos(mid) * inR;
        const y1 = cy + Math.sin(mid) * inR;
        const x2 = cx + Math.cos(mid) * sliceR;
        const y2 = cy + Math.sin(mid) * sliceR;
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0, lightenRgba(baseCol, 0.35));
        g.addColorStop(1, baseCol);
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = baseCol;
      }
      ctx.fill();
    }
    ctx.restore();
    return true;
  }

  const b4xChromePlugin = {
    id: 'b4xChromePlugin',
    beforeDatasetDraw(chart, args) {
      const s = chart.options._b4x;
      if (s && s.chartType === 3 && s.drawRoundedSlicesDonut && args.index === 0) {
        if (drawPieRoundedSlices(chart, args.meta, s)) return false;
      }
      if (s && s.chartType === 3 && s.drawCustomPieSlices && args.index === 0) {
        if (drawPieCustomSlices(chart, args.meta, s)) return false;
      }
    },
    beforeDatasetsDraw(chart) {
      const s = chart.options._b4x;
      if (!s) return;
      const { ctx, chartArea, scales } = chart;
      if (!chartArea) return;
      ctx.save();
      // Grid background fill
      if (s.drawGridBackground) {
        ctx.fillStyle = s.gridBackgroundColor ? toColor(s.gridBackgroundColor) : '#F8FAFC';
        ctx.fillRect(chartArea.left, chartArea.top, chartArea.right - chartArea.left, chartArea.bottom - chartArea.top);
      }
      // Custom grid lines behind data (dashed gridlines when DrawGridLinesBehindData is enabled)
      if (s.drawDashedGrid && s.drawGridLinesBehindData !== false) {
        drawCustomGridLines(chart, s);
      }
      // Zero line (only when drawZeroLine is enabled)
      if (s.drawZeroLine && scales && (s.chartType === 0 || s.chartType === 1 || s.chartType === 2 || s.chartType === 4 || s.chartType === 5 || s.chartType === 7 || s.chartType === 8)) {
        const isHoriz = s.chartType === 2;
        const valScale = isHoriz ? scales.x : scales.y;
        if (valScale && valScale.min <= 0 && valScale.max >= 0) {
          const px = valScale.getPixelForValue(0);
          const zlWidth = pickDef(s.zeroLineWidth, 0.5) * 1.5;
          if (zlWidth > 0) {
            ctx.strokeStyle = s.zeroLineColor ? toColor(s.zeroLineColor) : ((s.gridColor && s.gridColor !== 0) ? toColor(s.gridColor) : '#888888');
            ctx.lineWidth = zlWidth;
            ctx.beginPath();
            if (isHoriz) {
              ctx.moveTo(px, chartArea.top);
              ctx.lineTo(px, chartArea.bottom);
            } else {
              ctx.moveTo(chartArea.left, px);
              ctx.lineTo(chartArea.right, px);
            }
            ctx.stroke();
          }
        }
      }
      // Bar shadows (MPAndroidChart BarDataSet default rgb(215,215,215); rounded to match BarCornerRadius/PillShape)
      if (s.drawBarShadow && (s.chartType === 1 || s.chartType === 2 || s.chartType === 7)) {
        const isHoriz = s.chartType === 2;
        const shadowRad = s.effBarCornerRadius > 0 ? s.effBarCornerRadius : 0;
        ctx.fillStyle = s.barShadowColor ? toColor(s.barShadowColor) : 'rgb(215,215,215)';
        chart.data.datasets.forEach((ds, di) => {
          const dsType = ds.type || (s.chartType === 1 || s.chartType === 2 ? 'bar' : '');
          if (dsType !== 'bar') return;
          const meta = chart.getDatasetMeta(di);
          if (!meta || meta.hidden || !meta.data) return;
          meta.data.forEach(bar => {
            if (!bar) return;
            if (isHoriz) {
              const bh = bar.height || 16;
              fillRoundedRect(ctx, chartArea.left, bar.y - bh / 2, chartArea.right - chartArea.left, bh, shadowRad);
            } else {
              const bw = bar.width || 24;
              fillRoundedRect(ctx, bar.x - bw / 2, chartArea.top, bw, chartArea.bottom - chartArea.top, shadowRad);
            }
          });
        });
      }
      // Stacked bar inter-section gap geometry (keeps gridlines visible in gap)
      applyStackedBarGaps(chart, s);
      ctx.restore();
    },
    afterDatasetsDraw(chart) {
      const s = chart.options._b4x;
      if (!s) return;
      restoreStackedBarGaps(chart, s);
      const { ctx, chartArea } = chart;
      if (!chartArea) return;
      ctx.save();
      // Grid lines drawn in front of data when DrawGridLinesBehindData = False
      if (s.drawGridLinesBehindData === false) {
        drawCustomGridLines(chart, s);
      }
      // Chart area borders (MPAndroidChart BarLineChartBase default Color.BLACK)
      if (s.drawBorders && pickDef(s.borderWidth, 1) > 0) {
        const bw = pickDef(s.borderWidth, 1) * 1.5;
        const inset = bw / 2;
        ctx.strokeStyle = s.borderColor ? toColor(s.borderColor) : '#000000';
        ctx.lineWidth = bw;
        ctx.strokeRect(chartArea.left + inset, chartArea.top + inset, Math.max(0, chartArea.right - chartArea.left - bw), Math.max(0, chartArea.bottom - chartArea.top - bw));
      }
      const activeEls = chart.getActiveElements ? chart.getActiveElements() : [];
      // Crosshair highlight indicator lines on Cartesian charts
      if ((s.chartType === 0 || s.chartType === 4 || s.chartType === 7 || s.chartType === 8) && (s.drawHorizontalHighlightIndicator || s.drawVerticalHighlightIndicator)) {
        const targets = activeEls.length ? activeEls : (s.highlightIndex >= 0 ? [{ datasetIndex: s.highlightDataSetIndex || 0, index: Math.round(s.highlightIndex) }] : []);
        if (targets.length) {
          targets.forEach(t => {
            const meta = chart.getDatasetMeta(t.datasetIndex);
            const pt = meta && meta.data && meta.data[t.index];
            if (!pt || pt.x === undefined || pt.y === undefined) return;
            const dsCol = (chart.data && chart.data.datasets && chart.data.datasets[t.datasetIndex]) ? chart.data.datasets[t.datasetIndex]._baseColor : null;
            const hlCol = s.highlightColor ? toColor(s.highlightColor) : ((s.dashedHighlightLine && dsCol) ? dsCol : 'rgb(255,187,115)');
            const hlW = Math.max(0.5, (s.dashedHighlightLine ? Math.max(1, pickDef(s.highlightLineWidth, 0.5)) : pickDef(s.highlightLineWidth, 0.5)) * 1.5);
            ctx.save();
            ctx.strokeStyle = hlCol;
            ctx.lineWidth = hlW;
            if (s.dashedHighlightLine) ctx.setLineDash([8, 8]);
            if (s.drawVerticalHighlightIndicator) {
              const vFrom = (s.verticalHighlightSpan === 2) ? pt.y : chartArea.bottom;
              const vTo = (s.verticalHighlightSpan === 1) ? pt.y : chartArea.top;
              ctx.beginPath(); ctx.moveTo(pt.x, vFrom); ctx.lineTo(pt.x, vTo); ctx.stroke();
            }
            if (s.drawHorizontalHighlightIndicator && !s.dashedHighlightLine) {
              const hFrom = (s.horizontalHighlightSpan === 2) ? pt.x : chartArea.left;
              const hTo = (s.horizontalHighlightSpan === 1) ? pt.x : chartArea.right;
              ctx.beginPath(); ctx.moveTo(hFrom, pt.y); ctx.lineTo(hTo, pt.y); ctx.stroke();
            }
            ctx.restore();
          });
        }
      }
      // Line & Radar highlight halo (drawn for active/highlighted entries matching Java)
      if (s.drawHighlightCircle && (s.chartType === 0 || s.chartType === 6 || s.chartType === 7)) {
        const targets = activeEls.length ? activeEls : (s.highlightIndex >= 0 ? [{ datasetIndex: s.highlightDataSetIndex || 0, index: Math.round(s.highlightIndex) }] : []);
        if (targets.length) {
          const fill = s.radarHaloFillColor ? toColor(s.radarHaloFillColor, pickDef(s.radarHaloAlpha, 76)) : 'rgba(66,133,244,0.28)';
          const stroke = s.radarHaloStrokeColor ? toColor(s.radarHaloStrokeColor) : null;
          const innerR = s.chartType === 6 ? pickDef(s.radarHaloInnerRadius, 3) : 0;
          const outerR = (s.highlightCircleRadius > 0 && s.highlightCircleRadius !== 5) ? s.highlightCircleRadius : (s.chartType === 6 ? pickDef(s.radarHaloOuterRadius, 6) : 5);
          const sw = pickDef(s.radarHaloStrokeWidth, 2);
          targets.forEach(t => {
            const meta = chart.getDatasetMeta(t.datasetIndex);
            const pt = meta && meta.data && meta.data[t.index];
            if (!pt || pt.x === undefined || pt.y === undefined) return;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, outerR + innerR, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            if (stroke && sw > 0) {
              ctx.lineWidth = sw;
              ctx.strokeStyle = stroke;
              ctx.stroke();
            }
          });
        }
      }
      // Transparent inner ring for donut charts (drawn OVER slice inner edge, UNDER holeColor)
      if (s.chartType === 3 && (s.isDonut || s.drawHoleEnabled) && s.transparentCircleAlpha > 0 && s.transparentCircleRadius > s.holeRadius) {
        const arc0 = chart.getDatasetMeta(0)?.data?.[0];
        if (arc0 && arc0.outerRadius > 0) {
          const outerR = arc0.outerRadius;
          const holePct = s.holeRadius > 1 ? s.holeRadius / 100 : s.holeRadius;
          const innerR = s.drawSlicesUnderHole ? outerR * holePct : arc0.innerRadius;
          const tPct = s.transparentCircleRadius > 1 ? s.transparentCircleRadius / 100 : s.transparentCircleRadius;
          const tOuter = outerR * tPct;
          if (tOuter > innerR) {
            ctx.save();
            ctx.fillStyle = toColor(s.transparentCircleColor || 0xFFFFFFFF, s.transparentCircleAlpha);
            if (s.transparentCircleClippedToSlices) {
              const arcs = chart.getDatasetMeta(0)?.data || [];
              arcs.forEach(a => {
                if (!a || (a.circumference !== undefined && Math.abs(a.circumference) <= 0.0001)) return;
                ctx.beginPath();
                ctx.arc(a.x, a.y, tOuter, a.startAngle, a.endAngle, false);
                ctx.arc(a.x, a.y, innerR, a.endAngle, a.startAngle, true);
                ctx.closePath();
                ctx.fill();
              });
            } else {
              ctx.beginPath();
              ctx.arc(arc0.x, arc0.y, tOuter, 0, Math.PI * 2);
              ctx.arc(arc0.x, arc0.y, innerR, 0, Math.PI * 2, true);
              ctx.fill();
            }
            ctx.restore();
          }
        }
      }
      // Donut HoleColor fill (mirrors Java PieChartRenderer: default white hole on full 360 donuts unless overridden)
      if (s.chartType === 3 && (s.isDonut || s.drawHoleEnabled) && (s.holeColor || (s.maxAngle || 360) >= 359)) {
        const arc0 = chart.getDatasetMeta(0)?.data?.[0];
        if (arc0 && arc0.outerRadius > 0) {
          const holePct = s.holeRadius > 1 ? s.holeRadius / 100 : s.holeRadius;
          const holeR = s.drawSlicesUnderHole ? (arc0.outerRadius * holePct) : arc0.innerRadius;
          if (holeR > 0) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(arc0.x, arc0.y, holeR, 0, Math.PI * 2);
            ctx.fillStyle = s.holeColor ? toColor(s.holeColor) : '#FFFFFF';
            ctx.fill();
            ctx.restore();
          }
        }
      }
      // Pie highlight outline when PieHighlightColor or active/programmatic slice is set
      if (s.chartType === 3 && s.pieHighlightColor) {
        const meta = chart.getDatasetMeta(0);
        const hiList = activeEls.length ? activeEls : (s.highlightIndex >= 0 ? [{ index: Math.round(s.highlightIndex) }] : []);
        if (hiList.length > 0 && meta && meta.data) {
          hiList.forEach(a => {
            const arc = meta.data[a.index];
            if (!arc) return;
            ctx.save();
            ctx.beginPath();
            ctx.arc(arc.x, arc.y, arc.outerRadius, arc.startAngle, arc.endAngle, false);
            if (arc.innerRadius > 0) ctx.arc(arc.x, arc.y, arc.innerRadius, arc.endAngle, arc.startAngle, true);
            else ctx.lineTo(arc.x, arc.y);
            ctx.closePath();
            ctx.lineWidth = 3;
            ctx.strokeStyle = toColor(s.pieHighlightColor);
            ctx.stroke();
            ctx.restore();
          });
        }
      }
      // Pie outside leader lines + inside entry labels
      if (s.chartType === 3) {
        drawPieLabelsAndLeaders(chart, s);
      }
      // Center text for Pie/Donut, Polar, and Radial
      if ((s.chartType === 3 || s.chartType === 9 || s.chartType === 10) && s.drawCenterText !== false && (s.centerText || s.centerSubtext)) {
        const arc0 = (s.chartType === 3) ? chart.getDatasetMeta(0)?.data?.[0] : null;
        const cx = arc0 ? arc0.x : ((chartArea.left + chartArea.right) / 2);
        const cyBase = arc0 ? arc0.y : ((chartArea.top + chartArea.bottom) / 2);
        const baseY = (s.maxAngle > 0 && s.maxAngle <= 180) ? -22 : 0;
        let offset = (baseY + (s.centerOffsetY || 0)) * 1.85;
        if (s.chartType === 10 && s.ringCenterImage && s.ringCenterImageSize > 0) {
          const twoLine = !!(s.centerSubtext);
          const halfText = (twoLine ? 1.5 : 0.5) * (s.valueFontSize || 10) * 1.35;
          const need = (s.ringCenterImageSize * 1.85) / 2 + halfText + 8;
          offset = baseY * 1.85 + Math.max((s.centerOffsetY || 0) * 1.85, need);
        }
        const cy = cyBase + offset;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const rawSub = (s.subtitleSize && s.subtitleSize !== 11) ? s.subtitleSize : Math.max(11, s.valueFontSize || 12);
        const subSize = Math.round(rawSub * 1.80);
        if (s.centerText) {
          const fontSize = s.centerSubtext
            ? Math.max(24, Math.round(subSize * 2.0))
            : Math.max(18, Math.round((s.valueFontSize || 12) * 1.85));
          ctx.font = 'bold ' + fontSize + 'px sans-serif';
          ctx.fillStyle = s.entryLabelColor ? toColor(s.entryLabelColor) : ((!s.centerSubtext && s.valueTextColor) ? toColor(s.valueTextColor) : '#1B263B');
          ctx.fillText(s.centerText, cx, s.centerSubtext ? cy - fontSize * 0.45 : cy);
        }
        if (s.centerSubtext) {
          ctx.font = subSize + 'px sans-serif';
          ctx.fillStyle = s.valueTextColor ? toColor(s.valueTextColor) : '#64748B';
          ctx.fillText(s.centerSubtext, cx, s.centerText ? cy + subSize * 0.95 : cy);
        }
      }
      // Dashed highlight line & persistent PillMarker badge (supports programmatic highlightIndex OR interactive active point)
      if (chart.scales && chart.scales.x) {
        const hi = s.highlightIndex >= 0 ? Math.round(s.highlightIndex) : (s.dashedHighlightLine && activeEls.length ? activeEls[0].index : -1);
        const di = s.highlightIndex >= 0 ? (s.highlightDataSetIndex || 0) : (activeEls.length ? activeEls[0].datasetIndex : 0);
        if (hi >= 0) {
          const meta = chart.getDatasetMeta ? chart.getDatasetMeta(di) : null;
          const el = meta && meta.data && meta.data[hi];
          const ds = chart.data.datasets[di];
          if (s.dashedHighlightLine) {
            const px = el ? el.x : chart.scales.x.getPixelForValue(hi);
            if (px >= chartArea.left && px <= chartArea.right) {
              ctx.save();
              ctx.setLineDash([12, 12]);
              ctx.strokeStyle = (typeof ds?.borderColor === 'string') ? ds.borderColor : '#64748B';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(px, chartArea.top);
              ctx.lineTo(px, chartArea.bottom);
              ctx.stroke();
              ctx.restore();
            }
            if (el && s.chartType === 0) {
              const strokeCol = typeof ds?.borderColor === 'string' ? ds.borderColor : '#2FB4B6';
              ctx.save();
              ctx.beginPath();
              ctx.arc(el.x, el.y, 13, 0, Math.PI * 2);
              ctx.fillStyle = lightenRgba(strokeCol, 0.72);
              ctx.fill();
              ctx.beginPath();
              ctx.arc(el.x, el.y, 8, 0, Math.PI * 2);
              ctx.fillStyle = '#FFFFFF';
              ctx.fill();
              ctx.lineWidth = 3.5;
              ctx.strokeStyle = strokeCol;
              ctx.stroke();
              ctx.restore();
            }
          }
          if (el && s.pillMarkerEnabled && s.drawMarkers !== false && s.highlightIndex >= 0) {
            const rawD = ds && ds.data ? ds.data[hi] : undefined;
            const rawVal = (typeof rawD === 'object' && rawD !== null) ? (rawD.y ?? rawD.c ?? 0) : Number(rawD);
            if (isFinite(rawVal)) {
              const yText = (Math.abs(rawVal - Math.round(rawVal)) < 1e-4) ? String(Math.round(rawVal)) : rawVal.toFixed(2);
              const xName = (chart.data.labels && chart.data.labels[hi]) ? String(chart.data.labels[hi]) : '';
              const pillText = (s.chartType === 1 || s.chartType === 2 || !xName) ? yText : (xName + ' \u00b7 ' + yText);
              ctx.save();
              ctx.font = 'bold 21px sans-serif';
              const tw = ctx.measureText(pillText).width;
              const pw = tw + 34, ph = 46;
              const px = Math.min(Math.max(el.x - pw / 2, chartArea.left + 2), chartArea.right - pw - 2);
              const py = Math.max(chartArea.top + 2, el.y - ph - 18);
              ctx.fillStyle = s.badgeBackgroundColor ? toColor(s.badgeBackgroundColor) : '#0F172A';
              const r = 15;
              ctx.beginPath();
              ctx.moveTo(px + r, py); ctx.arcTo(px + pw, py, px + pw, py + ph, r); ctx.arcTo(px + pw, py + ph, px, py + ph, r);
              ctx.arcTo(px, py + ph, px, py, r); ctx.arcTo(px, py, px + pw, py, r);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = s.badgeTextColor ? toColor(s.badgeTextColor) : '#FFFFFF';
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(pillText, px + pw / 2, py + ph / 2);
              ctx.restore();
            }
          }
        }
      }
      ctx.restore();
    }
  };
  Chart.register(b4xChromePlugin);

  function drawPieLabelsAndLeaders(chart, s) {
    const meta = chart.getDatasetMeta(0);
    const ds = chart.data.datasets[0];
    if (!meta || !meta.data || !meta.data.length || !ds) return;
    const xOut = s.drawEntryLabels && s.xValuePosition === 1;
    const yOut = s.drawValues && s.yValuePosition === 1;
    const xIn = s.drawEntryLabels && s.xValuePosition !== 1;
    const yIn = s.drawValues && s.yValuePosition !== 1;
    if (!xOut && !yOut && !xIn && !yIn) return;

    const ctx = chart.ctx;
    const rawArr = ds._rawValues || ds.data || [];
    const total = rawArr.reduce((acc, v) => acc + Math.abs(Number(v) || 0), 0) || 1;
    const stockPie = !!s.drawRoundedSlicesDonut;
    const valFontSize = stockPie ? Math.round(pickDef(s.valueFontSize, 10) * 1.4) : Math.round(pickDef(s.valueFontSize, 7) * 1.65);
    const lblFontSize = stockPie ? Math.round((s.hasExplicitValueFontSize ? pickDef(s.valueFontSize, 13) : 13) * 1.38) : Math.round((s.hasExplicitValueFontSize ? pickDef(s.valueFontSize, 13) : 13) * 1.65);
    const fontWeight = stockPie ? '400' : '600';
    const fontSize = valFontSize;
    const leftItems = [];
    const rightItems = [];

    meta.data.forEach((arc, j) => {
      if (!arc || arc.circumference <= 0.0001) return;
      const rawVal = Number(rawArr[j]) || 0;
      const dispVal = s.usePercentValues ? (rawVal / total) * 100 : rawVal;
      const valText = formatNumber(dispVal, s.axisPrefix, s.axisSuffix, s.decimals, s.thousandSeparator) + (s.usePercentValues ? '%' : '');
      const entryLabel = (chart.data.labels && chart.data.labels[j]) || '';
      const mid = (arc.startAngle + arc.endAngle) / 2;
      const cosA = Math.cos(mid);
      const sinA = Math.sin(mid);

      // Inside labels (stock PieChartRenderer puts value on top & entry label below centered in ring)
      if (xIn || yIn) {
        const anchorR = arc.innerRadius + (arc.outerRadius - arc.innerRadius) * (stockPie ? 0.50 : 0.56);
        const ix = arc.x + cosA * anchorR;
        const iy = arc.y + sinA * anchorR;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (xIn && entryLabel && yIn) {
          if (stockPie) {
            ctx.font = `${fontWeight} ${valFontSize}px sans-serif`;
            ctx.fillStyle = s.valueTextColor ? toColor(s.valueTextColor) : '#FFFFFF';
            ctx.fillText(valText, ix, iy - valFontSize * 0.52);
            ctx.font = `${fontWeight} ${lblFontSize}px sans-serif`;
            ctx.fillStyle = s.entryLabelColor ? toColor(s.entryLabelColor) : '#FFFFFF';
            ctx.fillText(entryLabel, ix, iy + lblFontSize * 0.52);
          } else {
            ctx.font = `${fontWeight} ${lblFontSize}px sans-serif`;
            ctx.fillStyle = s.entryLabelColor ? toColor(s.entryLabelColor) : '#FFFFFF';
            ctx.fillText(entryLabel, ix, iy - lblFontSize * 0.52);
            ctx.font = `${fontWeight} ${valFontSize}px sans-serif`;
            ctx.fillStyle = s.valueTextColor ? toColor(s.valueTextColor) : '#FFFFFF';
            ctx.fillText(valText, ix, iy + valFontSize * 0.62);
          }
        } else if (xIn && entryLabel) {
          ctx.font = `${fontWeight} ${lblFontSize}px sans-serif`;
          ctx.fillStyle = s.entryLabelColor ? toColor(s.entryLabelColor) : '#FFFFFF';
          ctx.fillText(entryLabel, ix, iy);
        } else if (yIn) {
          ctx.font = `${fontWeight} ${valFontSize}px sans-serif`;
          ctx.fillStyle = s.valueTextColor ? toColor(s.valueTextColor) : '#FFFFFF';
          ctx.fillText(valText, ix, iy);
        }
        ctx.restore();
      }

      // Outside leader items
      if (xOut || yOut) {
        const maxR = arc.outerRadius;
        const effP1 = Math.max(0.05, pickDef(s.valueLinePart1Length, 0.3));
        const effP2 = Math.max(0.05, pickDef(s.valueLinePart2Length, 0.4));
        const pt0R = maxR * ((s.valueLinePart1OffsetPercentage || 75) / 100);
        const pt1R = maxR * (1 + effP1 * 0.45);
        const arm = Math.max(16, maxR * effP2 * 0.38 * (s.valueLineVariableLength !== false ? Math.max(0.4, Math.abs(sinA)) : 1));
        const isLeft = cosA < 0;
        const pt0x = arc.x + cosA * pt0R;
        const pt0y = arc.y + sinA * pt0R;
        const pt1x = arc.x + cosA * pt1R;
        const pt1y = arc.y + sinA * pt1R;
        ctx.save();
        ctx.font = `600 ${fontSize}px sans-serif`;
        const w1 = (xOut && entryLabel) ? ctx.measureText(entryLabel).width : 0;
        const w2 = yOut ? ctx.measureText(valText).width : 0;
        ctx.restore();
        const textW = Math.max(w1, w2);
        let pt2x = isLeft ? pt1x - arm : pt1x + arm;
        if (isLeft) {
          pt2x = Math.max(pt2x, 15 + textW);
          if (pt2x > pt1x - 4) pt2x = Math.max(15 + textW, pt1x - 4);
        } else {
          pt2x = Math.min(pt2x, chart.width - 15 - textW);
          if (pt2x < pt1x + 4) pt2x = Math.min(chart.width - 15 - textW, pt1x + 4);
        }
        const labelPtx = isLeft ? pt2x - 5 : pt2x + 5;
        const blockH = (xOut && entryLabel && yOut) ? (fontSize * 2 + 6) : (fontSize + 4);
        const item = {
          index: j, left: isLeft, pt0x, pt0y, pt1x, pt1y, pt2x, labelPtx,
          desiredY: pt1y, finalY: pt1y, valText, entryLabel,
          hasLabel: xOut && !!entryLabel, hasValue: yOut,
          sliceColor: (ds.backgroundColor && ds.backgroundColor[j]) || '#64748B',
          blockH
        };
        if (isLeft) leftItems.push(item);
        else rightItems.push(item);
      }
    });

    [leftItems, rightItems].forEach(side => {
      side.sort((a, b) => a.desiredY - b.desiredY);
      let prevBottom = -1e9;
      side.forEach(it => {
        const top = it.desiredY - it.blockH / 2;
        const minTop = prevBottom + 4;
        let y = it.desiredY;
        if (top < minTop) y += (minTop - top);
        it.finalY = y;
        prevBottom = y + it.blockH / 2;
      });
      side.forEach(it => {
        ctx.save();
        ctx.strokeStyle = s.useValueColorForLine ? it.sliceColor : (s.valueLineColor ? toColor(s.valueLineColor) : '#000000');
        ctx.lineWidth = Math.max(1, s.valueLineWidth || 1);
        ctx.beginPath();
        ctx.moveTo(it.pt0x, it.pt0y);
        ctx.lineTo(it.pt1x, it.pt1y);
        ctx.lineTo(it.pt2x, it.finalY);
        ctx.stroke();

        ctx.textAlign = it.left ? 'right' : 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `600 ${fontSize}px sans-serif`;
        if (it.hasValue && it.hasLabel) {
          ctx.fillStyle = s.valueTextColor ? toColor(s.valueTextColor) : '#334155';
          ctx.fillText(it.valText, it.labelPtx, it.finalY - fontSize * 0.52);
          ctx.fillStyle = s.entryLabelColor ? toColor(s.entryLabelColor) : '#334155';
          ctx.fillText(it.entryLabel, it.labelPtx, it.finalY + fontSize * 0.58);
        } else if (it.hasLabel) {
          ctx.fillStyle = s.entryLabelColor ? toColor(s.entryLabelColor) : '#334155';
          ctx.fillText(it.entryLabel, it.labelPtx, it.finalY);
        } else if (it.hasValue) {
          ctx.fillStyle = s.valueTextColor ? toColor(s.valueTextColor) : '#334155';
          ctx.fillText(it.valText, it.labelPtx, it.finalY);
        }
        ctx.restore();
      });
    });
  }

  // ---- Main SithasoWebChart class ----
  function SithasoWebChart(el) {
    this._el = el;
    this._listeners = {};
    this._width = null;
    this._height = null;
    this._init();
  }

  SithasoWebChart.prototype.resolvePalette = function () {
    return (this.palette && this.palette.length > 0) ? this.palette : DEFAULT_PALETTE;
  };

  SithasoWebChart.prototype._init = function () {
    if (this._chart) {
      try { this._chart.destroy(); } catch (e) {}
      this._chart = null;
    }
    this.labels = [];
    this.dataSets = [];
    this.candles = [];
    this.limitLines = [];
    this.limitAreas = [];
    this.customLegendLabels = null;
    this.customLegendColors = null;
    this.suspendRedraw = false;
    this._chart = null;

    this._chartType = 0;
    this._title = '';
    this._showTitle = false;
    this._titleColor = 0;
    this._titleSize = 12;
    this._titleBold = false;
    this._titleGravity = 0;
    this._subtitle = '';
    this._showSubtitle = false;
    this._subtitleColor = 0;
    this._subtitleSize = 11;
    this._subtitleBold = false;
    this._subtitleGravity = 0;
    this._noDataText = 'No data yet';
    this._backgroundColor = 0;
    this._headerPaddingHorizontal = 12;
    this._headerPaddingTop = 8;
    this._headerPaddingBottom = 4;
    this._elevation = 0;
    this._cornerRadius = 0;
    this._palette = null;

    this._legendEnabled = 1;
    this._legendPosition = 2;
    this._legendForm = 1;
    this._legendTextColor = 0;
    this._legendFontSize = 10;
    this._legendFormSize = 8;
    this._legendDrawInside = false;
    this._legendOrientation = 0;
    this._legendDirection = 0;
    this._legendXEntrySpace = 6;
    this._legendYEntrySpace = 0;
    this._legendFormToTextSpace = 5;
    this._legendStackSpace = 3;

    this._drawGrid = true;
    this._gridColor = 0;
    this._gridLineWidth = 0.5;
    this._axisMinimum = -999999;
    this._axisMaximum = 999999;
    this._showRightAxis = false;
    this._xAxisPosition = 1;
    this._axisPrefix = '';
    this._axisSuffix = '';
    this._decimals = -1;
    this._thousandSeparator = false;
    this._labelCount = 6;
    this._xTitle = '';
    this._yTitle = '';
    this._xTitleColor = 0;
    this._yTitleColor = 0;
    this._xTitleSize = 11;
    this._yTitleSize = 11;
    this._yTitlePosition = 1;
    this._xLabelAngle = 0;

    this._drawValues = true;
    this._valueTextColor = 0;
    this._valueFontSize = 7;
    this._hasExplicitValueFontSize = false;
    this._valueAngle = 0;
    this._valueAlign = 1;

    this._lineWidth = 1;
    this._circleRadius = 4;
    this._drawCirclesEnabled = true;
    this._lineMode = 0; // MODE_LINEAR (MPAndroidChart LineDataSet default)
    this._drawFilledEnabled = false;
    this._fillColor = 0;
    this._fillAlpha = 85;
    this._hasExplicitFillAlpha = false;

    this._stacked = false;
    this._stackLabels = [];
    this._stackSectionsRounded = false;
    this._highlightFullBar = false;
    this._hasExplicitHighlightFullBar = false;
    this._drawValueAboveBar = true;
    this._drawWholeStack = true;
    this._barCornerRadius = 0;
    this._barCornerStyle = 0;
    this._barWidth = 0.85;
    this._stackGap = 0;
    this._pillShape = false;
    this._fitBars = false;

    this._isDonut = true;
    this._holeRadius = 50;
    this._transparentCircleRadius = 55;
    this._sliceSpace = 0;
    this._automaticallyDisableSliceSpacing = false;
    this._sliceCornerRadius = 0;
    this._padAngle = 0;
    this._borderRadius = 0;
    this._drawEntryLabels = true;
    this._entryLabelColor = 0;
    this._centerText = '';
    this._drawCenterText = true;
    this._roundedSlicesReversed = false;
    this._centerSubtext = '';
    this._centerOffsetY = 0;

    this._scatterShape = 0;
    this._scatterShapeSize = 7.5;
    this._normalizeBubbleSize = true;
    this._drawWebEnabled = true;
    this._webLineWidth = 1.5;
    this._webColor = 0;
    this._webLineWidthInner = 0.75;
    this._webColorInner = 0;
    this._webAlpha = 150;
    this._skipWebLineCount = 0;

    this._candleIncreasingColor = 0;
    this._candleDecreasingColor = 0;
    this._candleShadowWidth = 1.5;
    this._candleIncreasingFill = false;
    this._candleDecreasingFill = true;
    this._candleBarSpace = 0.1;
    this._candleShadowColor = 0;
    this._candleShadowColorSameAsCandle = false;
    this._candleNeutralColor = 0;
    this._showCandleBar = true;

    this._allowZoom = true;
    this._pinchZoom = false;
    this._dragEnabled = true;
    this._doubleTapZoom = true;
    this._animate = false;
    this._hasExplicitAnimate = false;
    this._animateXYEnabled = false;
    this._animationDuration = 650;
    this._animationEasing = 5;
    this._theme = 0;

    this._invertedY = false;
    this._drawZeroLine = false;
    this._zeroLineColor = 0;
    this._zeroLineWidth = 0.5;
    this._maxAngle = 360;
    this._rotationAngle = null;
    this._badgeText = '';
    this._badgeTextColor = 0;
    this._badgeBackgroundColor = 0;
    this._drawAxisLine = true;
    this._drawXGrid = true;
    this._drawYGrid = true;
    this._drawAxisValues = true;
    this._fillGradient = false;
    this._drawBarShadow = false;
    this._barShadowColor = 0;
    this._barGradient = false;
    this._sliceGradient = false;
    this._ringWidth = 16;
    this._ringGap = 8;
    this._radialDashed = false;
    this._ringDashLength = 4;
    this._ringDashSpace = 4;
    this._ringGradient = false;
    this._ringLineCap = 1;
    this._ringEndLabels = false;
    this._ringCenterImage = null;
    this._ringCenterImageSize = 64;
    this._drawRoundedSlices = false;

    this._highlightIndex = -1;
    this._highlightDataSetIndex = 0;
    this._pillMarkerEnabled = false;
    this._dashedHighlightLine = false;
    this._extraLeftOffset = 0;
    this._extraTopOffset = 0;
    this._extraRightOffset = 0;
    this._extraBottomOffset = 0;
    this._drawDashedGrid = false;
    this._gridDashLength = 10;
    this._gridDashSpace = 5;
    this._ignoreZero = false;
    this._axisGranularity = 0;
    this._dragDecelerationEnabled = true;
    this._dragDecelerationFriction = 0.9;
    this._scrollEnabled = true;
    this._minOffset = null;
    this._loading = false;
    this._loadingText = '';
    this._hardwareAcceleration = true;
    this._drawMarkers = true;
    this._maxHighlightDistance = 500;
    this._touchEnabled = true;
    this._dragXEnabled = true;
    this._dragYEnabled = true;
    this._scaleXEnabled = true;
    this._scaleYEnabled = true;
    this._scaleMinimaX = 1;
    this._scaleMinimaY = 1;
    this._highlightPerDrag = true;
    this._autoScaleMinMax = false;
    this._visibleYRangeMin = 0;
    this._visibleYRangeMax = 0;
    this._gridBackgroundColor = 0;
    this._drawGridBackground = false;
    this._drawBorders = false;
    this._borderColor = 0;
    this._borderWidth = 1;
    this._clipValuesToContent = false;
    this._keepPositionOnRotation = false;
    this._dragOffsetX = 0;
    this._dragOffsetY = 0;
    this._usePercentValues = false;
    this._drawHoleEnabled = true;
    this._minAngleForSlices = 0;
    this._drawSlicesUnderHole = false;
    this._holeColor = 0;
    this._transparentCircleColor = 0;
    this._transparentCircleAlpha = 105;
    this._rotationEnabled = true;
    this._pieMaxVisibleCount = 0;
    this._barBorderWidth = 0;
    this._barBorderColor = 0;
    this._highlightAlpha = 120;
    this._xValuePosition = 0;
    this._yValuePosition = 0;
    this._valueLineColor = 0;
    this._valueLineWidth = 1;
    this._valueLinePart1Length = 0.3;
    this._valueLinePart2Length = 0.4;
    this._valueLinePart1OffsetPercentage = 75;
    this._useValueColorForLine = false;
    this._valueLineVariableLength = true;
    this._yLabelAngle = 0;
    this._transparentCircleClippedToSlices = false;
    this._decimationEnabled = false;
    this._clipDataToContent = true;
    this._verticalHighlightSpan = 0;
    this._horizontalHighlightSpan = 0;
    this._axisMinLabels = 2;
    this._axisMaxLabels = 25;
    this._selectionShift = 9;
    this._pieHighlightColor = 0;
    this._cubicIntensity = 0.2;
    this._fillBaseline = 0;
    this._fillBaselineEnabled = false;
    this._drawHighlightCircle = false;
    this._highlightCircleRadius = 5;
    this._circleHoleRadius = 2;
    this._circleHoleColor = 0;
    this._highlightColor = 0;
    this._highlightLineWidth = 0.5;
    this._drawHorizontalHighlightIndicator = true;
    this._drawVerticalHighlightIndicator = true;
    this._scatterHoleRadius = 0;
    this._scatterHoleColor = 0;
    this._radarCornerRadius = 0;
    this._radarHaloFillColor = 0;
    this._radarHaloStrokeColor = 0;
    this._radarHaloAlpha = 76;
    this._radarHaloInnerRadius = 3;
    this._radarHaloOuterRadius = 4;
    this._radarHaloStrokeWidth = 2;
    this._axisLineColor = 0;
    this._axisLineWidth = 0.5;
    this._forceLabels = false;
    this._granularityEnabled = false;
    this._spaceTop = 10;
    this._spaceBottom = 10;
    this._hasExplicitSpaceTop = false;
    this._hasExplicitSpaceBottom = false;
    this._spaceMin = 0;
    this._spaceMax = 0;
    this._yLabelPosition = 0;
    this._avoidFirstLastClipping = false;
    this._drawLimitLinesBehindData = false;
    this._limitLinePosition = 2;
    this._drawGridLinesBehindData = true;
    this._groupSpace = 0.20;
    this._barSpace = 0.05;
    this._drawOrder = '';
    this._lastStackIndex = -1;
    this._lastAxis = 0;
    this._animationEasingY = undefined;
    this._visibleYAxis = 0;
    this._selectedDS = -1;
    this._selectedEntry = -1;
    this._selRadius = 0;
    this._lastPieRotation = undefined;
    this._sampleLabels = 'Jan,Feb,Mar,Apr';
    this._sampleValues = '10,25,18,40';
    this._titleAlign = 'LEFT';
    this._axisTitleSize = 11;
    this._axisLabelSize = 10;
    if (this._spinRaf && typeof cancelAnimationFrame === 'function') { try { cancelAnimationFrame(this._spinRaf); } catch (e) {} }
    this._spinRaf = 0;
    this._vpOffsets = null;
    this._visXMin = null; this._visXMax = null; this._visYMin = null; this._visYMax = null;
    this._hasExplicitLabels = false;
    this._autoRtLabels = false;
    this._suppressNextClick = false;
    this._suppressValueClick = false;

    this.yRangeSet = false; this.yMin = null; this.yMax = null;
    this.xRangeSet = false; this.xMin = null; this.xMax = null;
  };

  // ---- Events ----
  SithasoWebChart.prototype.on = function (ev, fn) {
    const k = String(ev).toLowerCase();
    if (!this._listeners[k]) this._listeners[k] = [];
    this._listeners[k].push(fn);
    return this;
  };
  SithasoWebChart.prototype.off = function (ev, fn) {
    const k = String(ev).toLowerCase();
    if (!this._listeners[k]) return this;
    this._listeners[k] = fn ? this._listeners[k].filter(f => f !== fn) : [];
    return this;
  };
  SithasoWebChart.prototype._emit = function (ev, detail) {
    const k = String(ev).toLowerCase();
    (this._listeners[k] || []).forEach(fn => { try { fn(detail); } catch (e) {} });
    if (this._el && typeof this._el.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      this._el.dispatchEvent(new CustomEvent(k, { detail, bubbles: true }));
    }
  };

  // ---- Lifecycle ----
  SithasoWebChart.prototype.initialize = function (ba, eventName) {
    this._ba = ba;
    this._eventName = eventName;
    this.resetProperties();
  };
  SithasoWebChart.prototype._initialize = function (ba, activity, eventName) { this.initialize(ba, eventName); };
  SithasoWebChart.prototype.designerCreateView = function (base, lw, props) {
    if (props) this.applyProps(props);
    const hasAny = this.dataSets.some(d => (d.entries && d.entries.length) || (d.stacks && d.stacks.length)) || this.candles.length;
    if (!hasAny) {
      const was = this.suspendRedraw;
      this.suspendRedraw = true;
      const lbls = toLabelStrings(this._sampleLabels);
      const vals = String(this._sampleValues || '').split(/[|,]/).map(s => Number(s.trim())).filter(n => isFinite(n));
      if (lbls.length) this.labels = lbls;
      if (vals.length) {
        const ds = this._ensureDataSet(0);
        ds.name = this._title || 'Series 1';
        vals.forEach((v, i) => ds.entries.push({ x: i, y: v }));
      }
      this.suspendRedraw = was;
      if (!was) this.render();
    }
  };
  SithasoWebChart.prototype.applyProps = function (props) {
    const was = this.suspendRedraw;
    this.suspendRedraw = true;
    for (const k in props) {
      const m = 'set' + k.charAt(0).toUpperCase() + k.slice(1);
      if (typeof this[m] === 'function') try { this[m](props[k]); } catch (e) {}
    }
    this.suspendRedraw = was;
    if (!was) this.render();
  };
  SithasoWebChart.prototype.resetProperties = function () {
    const wasSuspended = this.suspendRedraw;
    this._init();
    this.suspendRedraw = wasSuspended;
    if (!this._listeners) this._listeners = {};
    if (!wasSuspended) this.render();
  };
  SithasoWebChart.prototype.resetToDefaults = function () { this.resetProperties(); };
  SithasoWebChart.prototype.refresh = function () { this.render(); };
  SithasoWebChart.prototype.beginUpdate = function () { this.suspendRedraw = true; };
  SithasoWebChart.prototype.endUpdate = function () { this.suspendRedraw = false; this.render(); };
  SithasoWebChart.prototype.applyCardStyle = function (elevationPx, radiusPx, bgColor) {
    this._elevation = elevationPx || 0;
    this._cornerRadius = radiusPx || 0;
    this._backgroundColor = bgColor || 0;
    this.render();
  };

  function normalizeSeriesTypeWeb(seriesType) {
    if (seriesType === null || seriesType === undefined || seriesType === '') return '';
    if (typeof seriesType === 'number') {
      if (seriesType === -1) return '';
      if (seriesType === 0) return 'LINE';
      if (seriesType === 1 || seriesType === 2) return 'BAR';
      if (seriesType === 4) return 'SCATTER';
      if (seriesType === 5) return 'BUBBLE';
      if (seriesType === 8) return 'CANDLE';
      return '';
    }
    const s = String(seriesType).trim().toUpperCase();
    if (!s || s === 'DEFAULT' || s === 'AUTO') return '';
    if (s === 'BAR' || s === 'COLUMN') return 'BAR';
    if (s === 'LINE') return 'LINE';
    if (s === 'SCATTER') return 'SCATTER';
    if (s === 'BUBBLE') return 'BUBBLE';
    if (s === 'CANDLE' || s === 'CANDLESTICK') return 'CANDLE';
    return '';
  }
  function defaultSeriesTypeForChartWeb(chartType) {
    if (chartType === 0) return 'LINE';
    if (chartType === 4) return 'SCATTER';
    if (chartType === 5) return 'BUBBLE';
    if (chartType === 8) return 'CANDLE';
    return 'BAR';
  }

  // ---- Data API ----
  SithasoWebChart.prototype._ensureDataSet = function (idx) {
    while (this.dataSets.length <= idx) {
      const i = this.dataSets.length;
      const pal = this.resolvePalette();
      this.dataSets.push({
        name: 'Series ' + (i + 1),
        color: pal[i % pal.length],
        _hasExplicitColor: false,
        entries: [],
        visible: true,
        lineWidth: null,
        pointRadius: null,
        showPoints: null,
        showValues: null,
        valueTextColor: 0,
        valueFontSize: null,
        lineMode: null,
        cubicIntensity: null,
        lineStyle: 'SOLID',
        dashLength: 0,
        dashGap: 0,
        markerShape: null,
        markerFilled: true,
        fillVisible: false,
        fillColor: 0,
        fillAlpha: null,
        fillGradient: false,
        fillBaseline: null,
        candleIncreasingColor: 0,
        candleDecreasingColor: 0,
        yAxis: 'LEFT',
        type: ''
      });
    }
    return this.dataSets[idx];
  };
  SithasoWebChart.prototype._effectiveSeriesType = function (dsIdx) {
    const ds = (dsIdx >= 0 && this.dataSets[dsIdx]) ? this.dataSets[dsIdx] : null;
    const explicit = ds ? normalizeSeriesTypeWeb(ds.type) : '';
    return explicit || defaultSeriesTypeForChartWeb(this._chartType || 0);
  };
  SithasoWebChart.prototype.setDataSetType = function (i, seriesType) {
    if (i < 0) return;
    this._ensureDataSet(i);
    this.dataSets[i].type = normalizeSeriesTypeWeb(seriesType);
    this.render();
  };
  SithasoWebChart.prototype.getDataSetType = function (i) {
    return (i >= 0 && this.dataSets[i] && this.dataSets[i].type) ? this.dataSets[i].type : '';
  };
  SithasoWebChart.prototype.clearData = function () {
    this.dataSets = []; this.labels = []; this.candles = [];
    this._hasExplicitLabels = false; this._autoRtLabels = false;
    this._selectedDS = -1; this._selectedEntry = -1; this._highlightIndex = -1; this._lastStackIndex = -1;
    this.render();
  };
  SithasoWebChart.prototype.clearValues = function () { this.dataSets.forEach(d => { d.entries = []; d.stacks = []; }); this.candles = []; this.render(); };
  SithasoWebChart.prototype.addLabel = function (l) { this._hasExplicitLabels = true; this._autoRtLabels = false; this.labels.push(l); this.render(); };
  SithasoWebChart.prototype.addLabels = function (arr) { this._hasExplicitLabels = true; this._autoRtLabels = false; (arr || []).forEach(l => this.labels.push(l)); this.render(); };
  SithasoWebChart.prototype.getLabels = function () { return this.labels.slice(); };
  SithasoWebChart.prototype.addDataSet = function (name, color) {
    const idx = this.dataSets.length;
    const ds = this._ensureDataSet(idx);
    ds.name = name || ('Series ' + (idx + 1));
    if (color && color !== 0) { ds.color = color; ds._hasExplicitColor = true; }
    else { ds.color = 0; ds._hasExplicitColor = false; }
    this.render();
    return idx;
  };
  SithasoWebChart.prototype.addBarDataSet = function (name, color) { const i = this.addDataSet(name, color); this.dataSets[i].type = 'BAR'; this.render(); return i; };
  SithasoWebChart.prototype.addLineDataSet = function (name, color) { const i = this.addDataSet(name, color); this.dataSets[i].type = 'LINE'; this.render(); return i; };
  SithasoWebChart.prototype.addScatterDataSet = function (name, color) { const i = this.addDataSet(name, color); this.dataSets[i].type = 'SCATTER'; this.render(); return i; };
  SithasoWebChart.prototype.addCandleDataSet = function (name, color) { const i = this.addDataSet(name, color); this.dataSets[i].type = 'CANDLE'; this.render(); return i; };
  SithasoWebChart.prototype.addBubbleDataSet = function (name, color) { const i = this.addDataSet(name, color); this.dataSets[i].type = 'BUBBLE'; this.render(); return i; };
  SithasoWebChart.prototype.addEntry = function (x, y, seriesIndex) {
    this.addRealtimeEntry(x, y, seriesIndex || 0, 0);
  };
  SithasoWebChart.prototype.addDataSetEntry = function (ds, x, y) {
    if (ds < 0) return;
    if (!this.dataSets[ds] && ds >= 0) this._ensureDataSet(ds);
    const st = this._effectiveSeriesType(ds);
    const entry = (st === 'BUBBLE') ? { x, y, r: 1 } : { x, y };
    this.dataSets[ds].entries.push(entry);
    this.render();
  };
  SithasoWebChart.prototype.addValues = function (ds, arr) {
    if (!arr || ds < 0) return;
    this._ensureDataSet(ds);
    const st = this._effectiveSeriesType(ds);
    const was = this.suspendRedraw;
    this.suspendRedraw = true;
    arr.forEach((v, i) => {
      if (Array.isArray(v)) {
        if (st === 'BAR') {
          if (this._stacked) {
            if (!this.dataSets[ds].stacks) this.dataSets[ds].stacks = [];
            this.dataSets[ds].stacks.push(v.map(n => toDoubleClean(n)));
          } else {
            const sum = v.reduce((a, b) => a + toDoubleClean(b), 0);
            this.dataSets[ds].entries.push({ x: i, y: sum });
          }
        } else if (st === 'CANDLE' && v.length >= 4) {
          const item = (v.length >= 5)
            ? { x: toDoubleClean(v[0]), high: toDoubleClean(v[1]), low: toDoubleClean(v[2]), open: toDoubleClean(v[3]), close: toDoubleClean(v[4]) }
            : { x: i, high: toDoubleClean(v[0]), low: toDoubleClean(v[1]), open: toDoubleClean(v[2]), close: toDoubleClean(v[3]) };
          if (ds === 0) this.candles.push(item);
          this.dataSets[ds].entries.push(item);
        } else if (st === 'BUBBLE' && v.length >= 3) {
          this.dataSets[ds].entries.push({ x: toDoubleClean(v[0]), y: toDoubleClean(v[1]), r: toDoubleClean(v[2]) });
        } else if (v.length >= 2) {
          this.dataSets[ds].entries.push({ x: toDoubleClean(v[0]), y: toDoubleClean(v[1]) });
        }
      } else {
        this.dataSets[ds].entries.push({ x: i, y: v });
      }
    });
    this.suspendRedraw = was;
    if (!was) this.render();
  };
  SithasoWebChart.prototype.addMapEntries = function (ds, map) {
    if (!map || ds < 0) return;
    this._ensureDataSet(ds);
    const was = this.suspendRedraw;
    this.suspendRedraw = true;
    Object.keys(map).forEach(k => this.dataSets[ds].entries.push({ x: toDoubleClean(k), y: toDoubleClean(map[k]) }));
    this.suspendRedraw = was;
    if (!was) this.render();
  };
  SithasoWebChart.prototype.addBubble = function (ds, x, y, size) { if (ds < 0 || size < 0) return; this._ensureDataSet(ds); this.dataSets[ds].entries.push({ x, y, r: size }); this.render(); };
  SithasoWebChart.prototype.addDataSetBubble = function (ds, x, y, size) { this.addBubble(ds, x, y, size); };
  SithasoWebChart.prototype.addCandle = function (ds, high, low, open, close) {
    if (close === undefined) { close = open; open = low; low = high; high = ds; ds = 0; }
    const item = { high, low, open, close, x: this.candles.length };
    this.candles.push(item);
    this._ensureDataSet(ds);
    this.dataSets[ds].entries.push(item);
    this.render();
  };
  SithasoWebChart.prototype.addDataSetCandle = function (ds, high, low, open, close) { this.addCandle(ds, high, low, open, close); };
  SithasoWebChart.prototype.addDataSetStack = function (i, stackValues) {
    if (i < 0) return;
    this._ensureDataSet(i);
    const ds = this.dataSets[i];
    if (!ds.stacks) ds.stacks = [];
    ds.stacks.push(Array.from(stackValues || []));
    this._stacked = true;
    this.render();
  };
  SithasoWebChart.prototype.addRealtimeEntry = function (x, y, seriesIndex, maxVisiblePoints) {
    let idx = seriesIndex || 0;
    if (this.dataSets.length === 0) this.addDataSet('Live', 0);
    if (idx < 0 || idx >= this.dataSets.length) idx = 0;
    const ds = this.dataSets[idx];
    const ct = this._chartType || 0;
    const entry = (ct === 5) ? { x, y, r: 1 } : { x, y };
    ds.entries.push(entry);
    const maxVis = Number(maxVisiblePoints) || 0;
    if (idx === 0 && !this._hasExplicitLabels && this.labels.length === 0) {
      this._autoRtLabels = true;
    }
    if (this._chart && !this.suspendRedraw) {
      const cds = this._chart.data.datasets[idx];
      if (cds) {
        if (idx === 0 && this._autoRtLabels) {
          const winStart = (maxVis > 0 && ds.entries.length > maxVis) ? ds.entries.length - maxVis : 0;
          this._chart.data.labels = ds.entries.slice(winStart).map((e, i) => String(Math.round(e.x !== undefined ? e.x : (winStart + i))));
          if (this._chart.options && this._chart.options.scales && this._chart.options.scales.x) {
            delete this._chart.options.scales.x.min;
            delete this._chart.options.scales.x.max;
          }
        }
        const winStart = (this._autoRtLabels && maxVis > 0 && ds.entries.length > maxVis) ? ds.entries.length - maxVis : 0;
        const viewEntries = ds.entries.slice(winStart);
        cds.data = (ct === 4 || ct === 5 || (ds.type && (ds.type.toUpperCase() === 'SCATTER' || ds.type.toUpperCase() === 'BUBBLE')))
          ? viewEntries.map(e => ct === 5 ? { x: e.x, y: e.y, r: e.r || 1 } : { x: e.x, y: e.y })
          : viewEntries.map(e => e.y);
        if (!this._autoRtLabels && maxVis > 0 && this._chart.scales && this._chart.scales.x) {
          const xs = this._chart.scales.x;
          const total = ds.entries.length;
          const hi = total - 1;
          const lo = Math.max(0, hi - maxVis + 1);
          this._chart.options.scales.x.min = xs.type === 'linear' ? (x - maxVis + 1) : lo;
          this._chart.options.scales.x.max = xs.type === 'linear' ? x : hi;
        }
        this._chart.update('none');
        return;
      }
    }
    this.render();
  };
  SithasoWebChart.prototype.addRealtimeValue = function (value, seriesIndex, maxVisiblePoints) {
    if (this.dataSets.length === 0) this.addDataSet('Live', 0);
    let idx = (seriesIndex >= 0 && seriesIndex < this.dataSets.length) ? seriesIndex : 0;
    const entries = this.dataSets[idx].entries;
    const nextX = entries.length > 0 ? ((entries[entries.length - 1].x ?? (entries.length - 1)) + 1) : 0;
    this.addRealtimeEntry(nextX, value, idx, maxVisiblePoints);
  };

  SithasoWebChart.prototype.updateEntry = function (ds, idx, x, y) {
    if (ds < 0 || idx < 0 || !this.dataSets[ds] || !this.dataSets[ds].entries[idx]) return;
    const e = this.dataSets[ds].entries[idx];
    e.x = x; e.y = y;
    if (ds === 0 && this.candles[idx]) { this.candles[idx].close = y; this.candles[idx].x = x; }
    this.render();
  };
  SithasoWebChart.prototype.removeEntry = function (ds, idx) {
    if (ds < 0 || idx < 0 || !this.dataSets[ds] || idx >= this.dataSets[ds].entries.length) return;
    this.dataSets[ds].entries.splice(idx, 1);
    if (ds === 0 && idx < this.candles.length) this.candles.splice(idx, 1);
    this.render();
  };
  SithasoWebChart.prototype.removeDataSet = function (idx) {
    if (idx < 0 || idx >= this.dataSets.length) return;
    this.dataSets.splice(idx, 1);
    if (idx === 0) this.candles = [];
    this.render();
  };
  SithasoWebChart.prototype.removeSeries = function (idx) { this.removeDataSet(idx); };
  SithasoWebChart.prototype._formatEntryOut = function (ds, e) {
    if (!e && e !== 0) return null;
    if (e.high !== undefined) return [e.high, e.low, e.open, e.close];
    if (this._chartType === 5) return [e.x, e.y, e.r !== undefined ? e.r : 1];
    if (this._chartType === 4 || (ds.type && ds.type.toUpperCase() === 'SCATTER')) return [e.x, e.y];
    return (typeof e === 'object' && 'y' in e) ? e.y : e;
  };
  SithasoWebChart.prototype.getSeriesData = function (idx) {
    if (idx < 0 || !this.dataSets || !this.dataSets[idx]) return [];
    const ds = this.dataSets[idx];
    if (ds.stacks && ds.stacks.length) return ds.stacks.map(s => s.slice());
    return (ds.entries || []).map(e => this._formatEntryOut(ds, e));
  };
  SithasoWebChart.prototype.getSeriesName = function (idx) { return (idx >= 0 && this.dataSets && this.dataSets[idx]) ? (this.dataSets[idx].name || '') : ''; };

  // Dataset-level accessors
  function dsSet(p) { return function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i][p] = v; this.render(); }; }
  function dsGet(p, fb) { return function (i) { return (i >= 0 && this.dataSets[i]) ? (this.dataSets[i][p] !== undefined && this.dataSets[i][p] !== null ? this.dataSets[i][p] : fb) : fb; }; }
  SithasoWebChart.prototype.setDataSetColor = function (i, c) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].color = c; this.dataSets[i]._hasExplicitColor = (c !== 0); this.render(); };
  SithasoWebChart.prototype.setDataSetName = dsSet('name');
  SithasoWebChart.prototype.getDataSetName = dsGet('name', '');
  SithasoWebChart.prototype.getDataSetCount = function () { return this.dataSets.length; };
  SithasoWebChart.prototype.getEntryCount = function (ds) { return (ds >= 0 && this.dataSets[ds]) ? this.dataSets[ds].entries.length : 0; };
  SithasoWebChart.prototype.getEntry = function (ds, idx) {
    if (ds < 0 || idx < 0 || !this.dataSets[ds]) return null;
    const d = this.dataSets[ds];
    if (d.stacks && d.stacks[idx]) return d.stacks[idx].slice();
    if (idx >= d.entries.length) return null;
    return this._formatEntryOut(d, d.entries[idx]);
  };
  SithasoWebChart.prototype.setDataSetVisible = function (i, v) { if (i >= 0 && this.dataSets[i]) { this.dataSets[i].visible = !!v; this.render(); } };
  SithasoWebChart.prototype.getDataSetVisible = dsGet('visible', false);
  SithasoWebChart.prototype.toggleDataSetVisible = function (i) { this.setDataSetVisible(i, !this.getDataSetVisible(i)); };
  SithasoWebChart.prototype.setDataSetAxis = function (i, a) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].yAxis = (a && String(a).toLowerCase() === 'right') ? 'RIGHT' : 'LEFT'; this.render(); };
  SithasoWebChart.prototype.setDataSetYAxis = function (i, a) { this.setDataSetAxis(i, a); };
  SithasoWebChart.prototype.getDataSetYAxis = dsGet('yAxis', 'LEFT');
  SithasoWebChart.prototype.setDataSetLineWidth = function (i, w) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].lineWidth = Math.max(0.5, w); this.render(); };
  SithasoWebChart.prototype.setDataSetPointRadius = function (i, r) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].pointRadius = Math.max(0, r); this.render(); };
  SithasoWebChart.prototype.setDataSetShowPoints = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].showPoints = !!v; this.render(); };
  SithasoWebChart.prototype.setDataSetShowValues = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].showValues = !!v; this.render(); };
  SithasoWebChart.prototype.getDataSetShowValues = dsGet('showValues', false);
  SithasoWebChart.prototype.setDataSetFillVisible = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].fillVisible = !!v; this.render(); };
  SithasoWebChart.prototype.setDataSetFillColor = function (i, c) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].fillColor = c; this.render(); };
  SithasoWebChart.prototype.setDataSetFillAlpha = function (i, a) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].fillAlpha = clampNum(Number(a), 0, 255); this.render(); };
  SithasoWebChart.prototype.setDataSetFillGradient = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].fillGradient = !!v; this.render(); };
  SithasoWebChart.prototype.setDataSetFillBaseline = function (i, b) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].fillBaseline = b; this.render(); };
  SithasoWebChart.prototype.setDataSetValueLabelColor = function (i, c) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].valueTextColor = c; this.render(); };
  SithasoWebChart.prototype.setDataSetValueLabelSize = function (i, s) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].valueFontSize = Math.max(1, Number(s) || 7); this.render(); };
  SithasoWebChart.prototype.setDataSetCandleColors = function (i, inc, dec) {
    if (i < 0) return;
    this._ensureDataSet(i);
    if (inc) this.dataSets[i].candleIncreasingColor = inc;
    if (dec) this.dataSets[i].candleDecreasingColor = dec;
    this.render();
  };
  SithasoWebChart.prototype.getDataSetFillBaseline = dsGet('fillBaseline', 'AUTO');
  SithasoWebChart.prototype.setDataSetLineMode = function (i, m) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].lineMode = m; this.render(); };
  SithasoWebChart.prototype.getDataSetLineMode = dsGet('lineMode', '');
  SithasoWebChart.prototype.setDataSetCubicIntensity = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].cubicIntensity = Math.max(0, Math.min(1, v)); this.render(); };
  SithasoWebChart.prototype.getDataSetCubicIntensity = dsGet('cubicIntensity', 0.2);
  SithasoWebChart.prototype.setDataSetLineStyle = function (i, s) {
    if (i < 0) return;
    this._ensureDataSet(i);
    const up = (s || 'SOLID').toUpperCase();
    this.dataSets[i].lineStyle = up;
    if (up === 'DASHED') { this.dataSets[i].dashed = true; if (!this.dataSets[i].dashLength) { this.dataSets[i].dashLength = 10; this.dataSets[i].dashGap = 10; } }
    else if (up === 'DOTTED') { this.dataSets[i].dashed = true; this.dataSets[i].dashLength = 3; this.dataSets[i].dashGap = 4; }
    else if (up === 'SOLID') { this.dataSets[i].dashed = false; }
    this.render();
  };
  SithasoWebChart.prototype.getDataSetLineStyle = dsGet('lineStyle', '');
  SithasoWebChart.prototype.setDataSetDashPattern = function (i, d, g) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].dashLength = d; this.dataSets[i].dashGap = g; this.dataSets[i].dashed = (d > 0); this.render(); };
  SithasoWebChart.prototype.getDataSetDashPattern = function (i) { return (i >= 0 && this.dataSets[i]) ? { DashLength: this.dataSets[i].dashLength || 0, GapLength: this.dataSets[i].dashGap || 0 } : { DashLength: 0, GapLength: 0 }; };
  SithasoWebChart.prototype.setDataSetShape = function (i, s) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].markerShape = s; this.render(); };
  SithasoWebChart.prototype.setDataSetMarkerShape = function (i, s) { this.setDataSetShape(i, s); };
  SithasoWebChart.prototype.getDataSetMarkerShape = dsGet('markerShape', '');
  SithasoWebChart.prototype.setDataSetMarkerFilled = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].markerFilled = !!v; this.render(); };
  SithasoWebChart.prototype.getDataSetMarkerFilled = dsGet('markerFilled', true);
  SithasoWebChart.prototype.setDataSetColors = function (i, arr) { if (i < 0) return; this._ensureDataSet(i); const c = Array.from(arr || []); this.dataSets[i].colors = c; this.dataSets[i]._colors = c; this.render(); };
  SithasoWebChart.prototype.setDataSetDashed = function (i, dashed) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i].dashed = !!dashed; this.render(); };
  SithasoWebChart.prototype.setDataSetStack = function (i, vals) {
    if (i < 0) return;
    this._ensureDataSet(i);
    this.dataSets[i]._stack = vals;
    if (Array.isArray(vals)) {
      if (!this.dataSets[i].stacks) this.dataSets[i].stacks = [];
      if (vals.length && Array.isArray(vals[0])) vals.forEach(st => this.dataSets[i].stacks.push(Array.from(st)));
      else this.dataSets[i].stacks.push(Array.from(vals));
      this._stacked = true;
    }
    this.render();
  };
  SithasoWebChart.prototype.setDataSetHighlightEnabled = function (i, v) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i]._he = !!v; this.render(); };
  SithasoWebChart.prototype.getDataSetHighlightEnabled = function (i) { return (i >= 0 && this.dataSets[i]) ? (this.dataSets[i]._he !== false) : false; };
  SithasoWebChart.prototype.setDataSetHighlightColor = function (i, c) { if (i < 0) return; this._ensureDataSet(i); this.dataSets[i]._hc = c; this.render(); };
  SithasoWebChart.prototype.setEntryColor = function (ds, idx, c) { if (ds < 0 || idx < 0) return; this._ensureDataSet(ds); if (!this.dataSets[ds]._entryColors) this.dataSets[ds]._entryColors = {}; this.dataSets[ds]._entryColors[idx] = toColor(c); this.render(); };

  // Limit lines & areas
  SithasoWebChart.prototype.addLimitLinePosition = function (label, value, color, lineWidth, dashed, position) {
    this.limitLines.push({
      label: label || '',
      value: Number(value) || 0,
      color: (color && color !== 0) ? color : 0xFFED5B5B,
      lineWidth: (typeof lineWidth === 'number' && lineWidth > 0) ? lineWidth : 2,
      dashed: typeof lineWidth === 'string' ? (lineWidth === 'DASHED') : !!dashed,
      position: position !== undefined ? position : this._limitLinePosition
    });
    this.render();
  };
  SithasoWebChart.prototype.addLimitLine = function (label, value, color, lineWidth, dashed) {
    this.addLimitLinePosition(label, value, color, lineWidth, dashed, this._limitLinePosition);
  };
  SithasoWebChart.prototype.clearLimitLines = function () { this.limitLines = []; this.render(); };
  SithasoWebChart.prototype.removeLimitLine = function (label) {
    const target = label === null || label === undefined ? '' : String(label);
    const before = this.limitLines.length;
    this.limitLines = this.limitLines.filter(l => l.label !== target);
    if (this.limitLines.length !== before) this.render();
  };
  SithasoWebChart.prototype.addLimitArea = function (min, max, color) { this.limitAreas.push({ min, max, color }); this.render(); };
  SithasoWebChart.prototype.clearLimitAreas = function () { this.limitAreas = []; this.render(); };

  // Custom legend
  SithasoWebChart.prototype.setCustomLegend = function (labels, colors) {
    const parsed = toLabelStrings(labels);
    this.customLegendLabels = parsed.length ? parsed : null;
    this.customLegendColors = (parsed.length && colors) ? Array.from(colors) : null;
    this.render();
  };
  SithasoWebChart.prototype.clearCustomLegend = function () { this.customLegendLabels = null; this.customLegendColors = null; this.render(); };

  // Theme presets (exact Java parity)
  SithasoWebChart.prototype.setTheme = function (theme) {
    this._theme = theme;
    if (theme === 1) { // NIGHTFALL
      this._palette = [0xFF2FB4B6, 0xFFF97066, 0xFFF5B041, 0xFF8B7CF6, 0xFF5DD39E];
      this._backgroundColor = 0;
      this._drawAxisLine = false; this._drawXGrid = false; this._drawYGrid = true;
      this._gridColor = 0xFFE2E8F0; this._barShadowColor = 0xFFEEF2F7;
      this._allowZoom = false; this._dragEnabled = false; this._legendEnabled = 2;
      this._xTitleColor = 0xFF64748B; this._yTitleColor = 0xFF64748B;
      this._titleColor = 0xFF0F172A; this._subtitleColor = 0xFF64748B; this._legendTextColor = 0xFF0F172A;
      this._extraLeftOffset = 0; this._extraTopOffset = 8; this._extraRightOffset = 8; this._extraBottomOffset = 4;
    } else if (theme === 2) { // NIGHTFALL_DARK
      this._palette = [0xFF2FB4B6, 0xFFF97066, 0xFFF5B041, 0xFF8B7CF6, 0xFF5DD39E];
      this._backgroundColor = 0xFF111C33;
      this._drawAxisLine = false; this._drawXGrid = false; this._drawYGrid = true;
      this._gridColor = 0x2494A3B8; this._barShadowColor = 0x1A94A3B8;
      this._allowZoom = false; this._dragEnabled = false; this._legendEnabled = 2;
      this._xTitleColor = 0xFF94A3B8; this._yTitleColor = 0xFF94A3B8;
      this._titleColor = 0xFFE2E8F0; this._subtitleColor = 0xFF94A3B8; this._legendTextColor = 0xFFE2E8F0;
      this._extraLeftOffset = 0; this._extraTopOffset = 8; this._extraRightOffset = 8; this._extraBottomOffset = 4;
    } else if (theme === 3) { // MATERIAL
      this._palette = [0xFF2ECC71, 0xFF3498DB, 0xFFF1C40F, 0xFFE74C3C, 0xFF9B59B6];
      this._backgroundColor = 0;
      this._drawAxisLine = true; this._drawXGrid = false; this._drawYGrid = true;
      this._gridColor = 0xFFE0E0E0; this._barShadowColor = 0xFFEEEEEE;
      this._allowZoom = true; this._dragEnabled = true; this._legendEnabled = 0;
      this._xTitleColor = 0xFF757575; this._yTitleColor = 0xFF757575;
      this._titleColor = 0xFF212121; this._subtitleColor = 0xFF757575; this._legendTextColor = 0xFF212121;
      this._extraLeftOffset = 0; this._extraTopOffset = 4; this._extraRightOffset = 4; this._extraBottomOffset = 4;
    } else if (theme === 4) { // PASTEL
      this._palette = [0xFF405980, 0xFF95A57C, 0xFFD9B8A2, 0xFFBF8686, 0xFFB33050];
      this._backgroundColor = 0;
      this._drawAxisLine = false; this._drawXGrid = false; this._drawYGrid = true;
      this._gridColor = 0xFFEDF2F7; this._barShadowColor = 0xFFE2E8F0;
      this._allowZoom = true; this._dragEnabled = true; this._legendEnabled = 0;
      this._xTitleColor = 0xFF718096; this._yTitleColor = 0xFF718096;
      this._titleColor = 0xFF2D3748; this._subtitleColor = 0xFF718096; this._legendTextColor = 0xFF2D3748;
      this._extraLeftOffset = 0; this._extraTopOffset = 4; this._extraRightOffset = 4; this._extraBottomOffset = 4;
    } else if (theme === 5) { // CYBERPUNK
      this._palette = [0xFF00F0FF, 0xFFFF0055, 0xFFFFE600, 0xFF7928CA, 0xFF00FF66];
      this._backgroundColor = 0xFF080B10;
      this._drawAxisLine = false; this._drawXGrid = true; this._drawYGrid = true;
      this._gridColor = 0x2500F0FF; this._barShadowColor = 0x1800F0FF;
      this._allowZoom = true; this._dragEnabled = true; this._legendEnabled = 0;
      this._xTitleColor = 0xFF8B949E; this._yTitleColor = 0xFF8B949E;
      this._titleColor = 0xFFFFFFFF; this._subtitleColor = 0xFF00F0FF; this._legendTextColor = 0xFFFFFFFF;
      this._extraLeftOffset = 0; this._extraTopOffset = 6; this._extraRightOffset = 6; this._extraBottomOffset = 4;
    } else if (theme === 6) { // LIBERTY
      this._palette = [0xFF2A6D82, 0xFF76AEAF, 0xFF88B4BB, 0xFF94D4D4, 0xFFCFF8F6];
      this._backgroundColor = 0xFFF0FDFA;
      this._drawAxisLine = false; this._drawXGrid = false; this._drawYGrid = true;
      this._gridColor = 0xFFCCFBF1; this._barShadowColor = 0xFFE6FFFA;
      this._allowZoom = true; this._dragEnabled = true; this._legendEnabled = 0;
      this._xTitleColor = 0xFF0F766E; this._yTitleColor = 0xFF0F766E;
      this._titleColor = 0xFF134E4A; this._subtitleColor = 0xFF0F766E; this._legendTextColor = 0xFF134E4A;
      this._extraLeftOffset = 0; this._extraTopOffset = 4; this._extraRightOffset = 4; this._extraBottomOffset = 4;
    } else {
      this._palette = null; this._backgroundColor = 0;
      this._drawAxisLine = true; this._drawXGrid = true; this._drawYGrid = true;
      this._gridColor = 0; this._barShadowColor = 0;
      this._allowZoom = true; this._dragEnabled = true; this._legendEnabled = 1;
      this._xTitleColor = 0; this._yTitleColor = 0; this._titleColor = 0; this._subtitleColor = 0; this._legendTextColor = 0;
      this._extraLeftOffset = 0; this._extraTopOffset = 0; this._extraRightOffset = 0; this._extraBottomOffset = 0;
    }
    this.render();
  };
  SithasoWebChart.prototype.applyNightfallTheme = function () { this.setTheme(1); };
  SithasoWebChart.prototype.applyNightfallDarkTheme = function () { this.setTheme(2); };
  SithasoWebChart.prototype.applyMaterialTheme = function () { this.setTheme(3); };
  SithasoWebChart.prototype.applyPastelTheme = function () { this.setTheme(4); };
  SithasoWebChart.prototype.applyCyberpunkTheme = function () { this.setTheme(5); };
  SithasoWebChart.prototype.applyLibertyTheme = function () { this.setTheme(6); };

  // Convenience composite setters
  SithasoWebChart.prototype.setChartTitle = function (t) { this._title = t || ''; this.render(); };
  SithasoWebChart.prototype.getChartTitle = function () { return this._title; };
  SithasoWebChart.prototype.setXAxisTitle = function (t) { this._xTitle = t || ''; this.render(); };
  SithasoWebChart.prototype.getXAxisTitle = function () { return this._xTitle; };
  SithasoWebChart.prototype.setYAxisTitle = function (t) { this._yTitle = t || ''; this.render(); };
  SithasoWebChart.prototype.getYAxisTitle = function () { return this._yTitle; };
  SithasoWebChart.prototype.setTitleAlignment = function (a) { this._titleGravity = clampNum(a, 0, 2); this.render(); };
  SithasoWebChart.prototype.setChartTitleAlignment = function (a) {
    const s = String(a ?? 'LEFT').toUpperCase();
    this._titleAlign = s;
    this._titleGravity = (s === 'CENTER' || a === 1) ? 1 : ((s === 'RIGHT' || a === 2) ? 2 : 0);
    this.render();
  };
  SithasoWebChart.prototype.getChartTitleAlignment = function () { return this._titleAlign || 'LEFT'; };
  SithasoWebChart.prototype.setLegendVisible = function (v) { this._legendEnabled = v ? 1 : 2; this.render(); };
  SithasoWebChart.prototype.getLegendVisible = function () { return this._legendEnabled !== 2; };
  SithasoWebChart.prototype.setGridVisible = function (v) { this._drawGrid = !!v; this.render(); };
  SithasoWebChart.prototype.setXAxisLabelRotation = function (deg) { this._xLabelAngle = deg; this.render(); };
  SithasoWebChart.prototype.setZoomEnabled = function (v) { this._allowZoom = !!v; this.render(); };
  SithasoWebChart.prototype.setPanEnabled = function (v) { this._dragEnabled = !!v; this.render(); };
  SithasoWebChart.prototype.setDonutMode = function (isDonut, hole) { this._isDonut = !!isDonut; this._drawHoleEnabled = !!isDonut; this._holeRadius = pickDef(hole, 50); this.render(); };
  SithasoWebChart.prototype.setRingDash = function (dash, space) { this._ringDashLength = Math.max(0, dash); this._ringDashSpace = Math.max(0, space); this._radialDashed = dash > 0; this.render(); };
  SithasoWebChart.prototype.setRingGradientEnabled = function (v) { this._ringGradient = !!v; this.render(); };
  SithasoWebChart.prototype.getRingGradientEnabled = function () { return !!this._ringGradient; };
  SithasoWebChart.prototype.setCenterText = function (main, sub) { this._centerText = main || ''; if (sub !== undefined) this._centerSubtext = sub || ''; this.render(); };
  SithasoWebChart.prototype.setCenterImage = function (bmp, size) { this._ringCenterImage = bmp; if (size !== undefined) this._ringCenterImageSize = Math.max(0, size); this.render(); };
  SithasoWebChart.prototype.setShowPercentages = function (v) { this._usePercentValues = !!v; this.render(); };
  SithasoWebChart.prototype.setShowValues = function (v) { this._drawValues = !!v; this.render(); };
  SithasoWebChart.prototype.setYRange = function (min, max) { if (max <= min) return; this.yMin = min; this.yMax = max; this.yRangeSet = true; this.render(); };
  SithasoWebChart.prototype.setXRange = function (min, max) { if (max <= min) return; this.xMin = min; this.xMax = max; this.xRangeSet = true; this.render(); };
  SithasoWebChart.prototype.resetAxisRanges = function () { this.yRangeSet = false; this.xRangeSet = false; this.yMin = null; this.yMax = null; this.xMin = null; this.xMax = null; this._visXMin = null; this._visXMax = null; this._visYMin = null; this._visYMax = null; this.render(); };
  SithasoWebChart.prototype.setExtraOffsets = function (l, t, r, b) { this._extraLeftOffset = l; this._extraTopOffset = t; this._extraRightOffset = r; this._extraBottomOffset = b; this.render(); };
  SithasoWebChart.prototype.setHeaderPadding = function (h, t, b) { this._headerPaddingHorizontal = h; this._headerPaddingTop = t; this._headerPaddingBottom = b; this.render(); };
  SithasoWebChart.prototype.setBadge = function (text, textCol, bgCol) { this._badgeText = text || ''; this._badgeTextColor = textCol || 0; this._badgeBackgroundColor = bgCol || 0; this.render(); };
  SithasoWebChart.prototype.setCandleColors = function (up, down) { this._candleIncreasingColor = up; this._candleDecreasingColor = down; this.render(); };
  SithasoWebChart.prototype.setRadialRingWidth = function (w) { this._ringWidth = Math.max(1, w); this.render(); };
  SithasoWebChart.prototype.setRadialRingSpacing = function (s) { this._ringGap = Math.max(0, s); this.render(); };
  SithasoWebChart.prototype.setRadialInnerRadius = function (r) { this._innerRadius = Math.max(0, r); this.render(); };
  SithasoWebChart.prototype.setRadialMaxValue = function (v) { this._maxValue = Math.max(0, v); this.render(); };
  SithasoWebChart.prototype.setBarMode = function (mode) { this._stacked = (mode === 'STACKED'); this.render(); };
  SithasoWebChart.prototype.setValueLabelRotation = function (a) { this._valueAngle = a; this.render(); };
  SithasoWebChart.prototype.getValueLabelRotation = function () { return this._valueAngle; };
  SithasoWebChart.prototype.setChartValueTextColor = function (c) { this._valueTextColor = c; this.render(); };
  SithasoWebChart.prototype.getChartValueTextColor = function () { return this._valueTextColor; };
  SithasoWebChart.prototype.setChartValueFontSize = function (s) { this._valueFontSize = s; this.render(); };
  SithasoWebChart.prototype.getChartValueFontSize = function () { return this._valueFontSize; };
  SithasoWebChart.prototype.setAxisTitleSize = function (s) { this._xTitleSize = s; this._yTitleSize = s; this._axisTitleSize = s; this.render(); };
  SithasoWebChart.prototype.getAxisTitleSize = function () { return this._axisTitleSize || 11; };
  SithasoWebChart.prototype.setAxisLabelSize = function (s) { this._axisLabelSize = s; this.render(); };
  SithasoWebChart.prototype.getAxisLabelSize = function () { return this._axisLabelSize || 10; };

  // Zoom / viewport / animation helpers
  SithasoWebChart.prototype.getSeriesCount = function () { return this.dataSets.length; };
  function buildChartAnimConfig(chartType, axisMode, durX, durY, eX, eY, defaultEasing) {
    const dX = Math.max(0, Math.round(Number(durX) || 0));
    const dY = Math.max(0, Math.round(Number(durY) || 0));
    const animX = (axisMode === 'x' || axisMode === 'xy') && dX > 0;
    const animY = (axisMode === 'y' || axisMode === 'xy') && dY > 0;
    if (!axisMode || (!animX && !animY)) return { animation: false, animations: false };
    const enX = EASING_NAMES[clampNum(pickDef(eX, defaultEasing), 0, 27)] || 'easeOutCubic';
    const enY = EASING_NAMES[clampNum(pickDef(eY, pickDef(eX, defaultEasing)), 0, 27)] || enX;
    const valBaselineY = (ctx) => {
      const ch = ctx.chart;
      const ys = ch.scales && (ctx.dataset?.yAxisID === 'y1' ? ch.scales.y1 : ch.scales.y);
      const ca = ch.chartArea;
      if (ys) {
        const p = ys.getPixelForValue(0);
        return ca ? Math.max(ca.top, Math.min(ca.bottom, p)) : p;
      }
      return ca ? ca.bottom : 0;
    };
    const valBaselineX = (ctx) => {
      const ch = ctx.chart;
      const xs = ch.scales && ch.scales.x;
      const ca = ch.chartArea;
      if (xs) {
        const p = xs.getPixelForValue(0);
        return ca ? Math.max(ca.left, Math.min(ca.right, p)) : p;
      }
      return ca ? ca.left : 0;
    };
    const anims = {};
    if (chartType === 3 || chartType === 9) {
      anims.circumference = animX ? { type: 'number', duration: dX, easing: enX, from: 0 } : { duration: 0 };
      anims.outerRadius = animY ? { type: 'number', duration: dY, easing: enY, from: 0 } : { duration: 0 };
    } else if (chartType === 10) {
      const dur = animY ? dY : dX;
      const en = animY ? enY : enX;
      anims.circumference = { type: 'number', duration: dur, easing: en, from: 0 };
    } else if (chartType === 6) {
      anims.x = (animX || animY) ? { type: 'number', duration: animX ? dX : dY, easing: animX ? enX : enY, from: (ctx) => ctx.chart.scales?.r?.xCenter ?? ctx.chart.chartArea?.left ?? 0 } : { duration: 0 };
      anims.y = (animX || animY) ? { type: 'number', duration: animY ? dY : dX, easing: enY, from: (ctx) => ctx.chart.scales?.r?.yCenter ?? ctx.chart.chartArea?.top ?? 0 } : { duration: 0 };
    } else if (chartType === 2) {
      anims.x = animY ? { type: 'number', duration: dY, easing: enY, from: valBaselineX } : { duration: 0 };
      anims.y = animX ? { type: 'number', duration: dX, easing: enX, from: (ctx) => ctx.chart.chartArea ? ctx.chart.chartArea.top : 0 } : { duration: 0 };
      anims.height = animX ? { type: 'number', duration: dX, easing: enX, from: 0 } : { duration: 0 };
    } else {
      anims.y = animY ? { type: 'number', duration: dY, easing: enY, from: valBaselineY } : { duration: 0 };
      anims.x = animX ? { type: 'number', duration: dX, easing: enX, from: (ctx) => ctx.chart.chartArea ? ctx.chart.chartArea.left : 0 } : { duration: 0 };
      if (chartType === 1 || chartType === 7) {
        anims.width = animX ? { type: 'number', duration: dX, easing: enX, from: 0 } : { duration: 0 };
      }
    }
    return {
      animation: {
        duration: Math.max(animX ? dX : 0, animY ? dY : 0),
        easing: animY ? enY : enX,
        ...(chartType === 3 ? { animateRotate: animX, animateScale: animY } : {})
      },
      animations: anims
    };
  }
  SithasoWebChart.prototype._replayAnim = function (durX, durY, eX, eY, axisMode) {
    if (!this._chart) return;
    const ch = this._chart;
    const prevAnim = ch.options.animation;
    const prevAnims = ch.options.animations;
    const baseDur = Math.max(0, Math.round(pickDef(durX, pickDef(this._animationDuration, 650))));
    const dY = Math.max(0, Math.round(pickDef(durY, baseDur)));
    const cfg = buildChartAnimConfig(this._chartType || 0, axisMode, baseDur, dY, eX, eY, this._animationEasing);
    ch.options.animation = cfg.animation;
    ch.options.animations = cfg.animations;
    try { ch.reset(); ch.update(); } catch (e) {}
    setTimeout(() => {
      if (this._chart === ch) {
        ch.options.animation = prevAnim;
        ch.options.animations = prevAnims;
      }
    }, Math.max(baseDur, dY) + 30);
  };
  SithasoWebChart.prototype.animateX = function (d) { this._replayAnim(d, 0, undefined, undefined, 'x'); };
  SithasoWebChart.prototype.animateY = function (d) { this._replayAnim(0, d, undefined, undefined, 'y'); };
  SithasoWebChart.prototype.animateXY = function (xd, yd) { this._replayAnim(xd, yd, undefined, undefined, 'xy'); };
  SithasoWebChart.prototype.animateXWithEasing = function (d, e) { if (d > 0) this._replayAnim(d, 0, e, e, 'x'); };
  SithasoWebChart.prototype.animateYWithEasing = function (d, e) { if (d > 0) this._replayAnim(0, d, e, e, 'y'); };
  SithasoWebChart.prototype.animateXYWithEasing = function (xd, yd, e) { if (xd > 0 || yd > 0) this._replayAnim(xd, yd, e, e, 'xy'); };
  SithasoWebChart.prototype.animateXYWithEasings = function (xd, yd, ex, ey) { this._animationEasingY = ey; if (xd > 0 || yd > 0) this._replayAnim(xd, yd, ex, ey, 'xy'); };
  SithasoWebChart.prototype.animateDataChange = function (d) { this._replayAnim(0, d, undefined, undefined, 'y'); };
  SithasoWebChart.prototype.animateValue = function (dataSetIndex, entryIndex, toY, durationMillis) {
    if (!this._chart || !durationMillis || durationMillis <= 0) return;
    const ds = this.dataSets[dataSetIndex];
    const chartDs = this._chart.data && this._chart.data.datasets && this._chart.data.datasets[dataSetIndex];
    if (!ds || !chartDs || entryIndex < 0 || entryIndex >= (chartDs.data ? chartDs.data.length : 0)) return;
    const rawCur = chartDs.data[entryIndex];
    const isObj = typeof rawCur === 'object' && rawCur !== null;
    const fromY = Number(isObj ? (rawCur.y ?? rawCur.c ?? 0) : rawCur) || 0;
    const targetY = Number(toY) || 0;
    if (typeof requestAnimationFrame !== 'function') {
      if (isObj) rawCur.y = targetY; else chartDs.data[entryIndex] = targetY;
      if (ds.entries[entryIndex] && typeof ds.entries[entryIndex] === 'object') ds.entries[entryIndex].y = targetY;
      this._chart.update('none');
      return;
    }
    const startTs = performance.now();
    const ch = this._chart;
    const step = (now) => {
      if (this._chart !== ch || ch._destroyed) return;
      const t = Math.min(1, (now - startTs) / durationMillis);
      const eased = 1 - Math.pow(1 - t, 3);
      const curY = fromY + (targetY - fromY) * eased;
      if (isObj) rawCur.y = curY; else chartDs.data[entryIndex] = curY;
      if (ds.entries[entryIndex] && typeof ds.entries[entryIndex] === 'object') ds.entries[entryIndex].y = curY;
      else if (ds.entries[entryIndex] !== undefined) ds.entries[entryIndex] = curY;
      ch.update('none');
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  SithasoWebChart.prototype.stopAnimations = function () { if (this._chart) this._chart.stop(); };
  SithasoWebChart.prototype.zoomIn = function () { if (this._chart && this._chart.zoom) this._chart.zoom(1.2); };
  SithasoWebChart.prototype.zoomOut = function () { if (this._chart && this._chart.zoom) this._chart.zoom(0.8); };
  SithasoWebChart.prototype.resetZoom = function () { if (this._chart && this._chart.resetZoom) this._chart.resetZoom(); };
  SithasoWebChart.prototype.fitScreen = function () { this._visXMin = null; this._visXMax = null; this._visYMin = null; this._visYMax = null; this.resetZoom(); this.render(); };
  SithasoWebChart.prototype.zoom = function (sx, sy, x, y) {
    if (!this._chart || !this._chart.zoom) return;
    const toPluginZoom = (s) => {
      const n = Number(s);
      if (!isFinite(n) || n <= 0) return 1;
      return Math.max(0.01, Math.min(1.99, 2 - 1 / n));
    };
    const zVal = (sx !== undefined && sy !== undefined)
      ? { x: toPluginZoom(sx), y: toPluginZoom(sy) }
      : toPluginZoom(sx !== undefined ? sx : 1.2);
    this._chart.zoom(zVal, 'none');
    if (x !== undefined || y !== undefined) {
      this._moveWindow(x, y, true, 0);
    }
  };
  SithasoWebChart.prototype.zoomToCenter = function (sx, sy) {
    if (!this._chart || !this._chart.scales) return this.zoom(sx, sy);
    const xs = this._chart.scales.x, ys = this._chart.scales.y;
    const cxVal = xs ? (xs.min + xs.max) / 2 : 0;
    const cyVal = ys ? (ys.min + ys.max) / 2 : 0;
    this.zoom(sx, sy, cxVal, cyVal);
  };
  SithasoWebChart.prototype.zoomAnimated = function (sx, sy, x, y, durationMs) { this.zoom(sx, sy, x, y); };
  SithasoWebChart.prototype._moveWindow = function (x, y, center, axis) {
    if (!this._chart || !this._chart.scales || !this._chart.options || !this._chart.options.scales) return;
    const isHoriz = (this._chartType === 2);
    const xKey = isHoriz ? 'y' : 'x';
    const yKey = isHoriz ? ((axis === 1 && this._chart.scales.xTop) ? 'xTop' : 'x') : ((axis === 1 && this._chart.scales.y1) ? 'y1' : 'y');
    const xs = this._chart.scales[xKey];
    const xOpt = this._chart.options.scales[xKey];
    if (x !== undefined && x !== null && xs && xOpt) {
      let span = Math.max(0.001, (xs.max !== undefined && xs.min !== undefined) ? (xs.max - xs.min) : 1);
      if (this._visXMax > 0) span = Math.min(span, this._visXMax);
      const lblCount = (this._chart.data && Array.isArray(this._chart.data.labels)) ? this._chart.data.labels.length : 0;
      let targetMin = center ? (Number(x) - span / 2) : Number(x);
      if (lblCount > 1) {
        const fullMax = lblCount - 1;
        targetMin = clampNum(targetMin, 0, Math.max(0, fullMax - span));
      }
      xOpt.min = targetMin;
      xOpt.max = targetMin + span;
    }
    const ys = this._chart.scales[yKey];
    const yOpt = this._chart.options.scales[yKey];
    if (y !== undefined && y !== null && ys && yOpt) {
      const ySpan = Math.max(0.001, (ys.max !== undefined && ys.min !== undefined) ? (ys.max - ys.min) : 1);
      const targetYMin = center ? (Number(y) - ySpan / 2) : Number(y);
      yOpt.min = targetYMin;
      yOpt.max = targetYMin + ySpan;
    }
    this._chart.update('none');
  };
  SithasoWebChart.prototype.moveViewToX = function (x) { this._moveWindow(x, null, false, 0); };
  SithasoWebChart.prototype.moveViewTo = function (x, y) { this._moveWindow(x, y, false, 0); };
  SithasoWebChart.prototype.moveViewToAnimated = function (x, y, axis, durationMs) {
    this._lastAxis = axis === 1 ? 1 : 0;
    this._moveWindow(x, y, false, this._lastAxis);
  };
  SithasoWebChart.prototype.centerViewTo = function (x, y, axis) { this._moveWindow(x, y, true, axis === 1 ? 1 : 0); };
  SithasoWebChart.prototype.centerViewToY = function (yValue, axis) { this._moveWindow(null, yValue, true, axis === 1 ? 1 : 0); };
  SithasoWebChart.prototype.centerViewToAnimated = function (x, y, axis, durationMs) { this.centerViewTo(x, y, axis); };
  SithasoWebChart.prototype.setVisibleXRange = function (min, max) { this._visXMin = min; this._visXMax = max; this.render(); };
  SithasoWebChart.prototype.setVisibleXRangeMaximum = function (m) { this._visXMax = m; this.render(); };
  SithasoWebChart.prototype.setVisibleXRangeMinimum = function (m) { this._visXMin = m; this.render(); };
  SithasoWebChart.prototype.setVisibleYRangeMaximum = function (m, axis) { this._visibleYRangeMax = m; this._visYMax = m; this._visibleYAxis = axis === 1 ? 1 : 0; this.render(); };
  SithasoWebChart.prototype.setVisibleYRangeMinimum = function (m, axis) { this._visibleYRangeMin = m; this._visYMin = m; this._visibleYAxis = axis === 1 ? 1 : 0; this.render(); };
  SithasoWebChart.prototype.setVisibleYRange = function (min, max, axis) { this._visibleYRangeMin = min; this._visibleYRangeMax = max; this._visYMin = min; this._visYMax = max; this._visibleYAxis = axis === 1 ? 1 : 0; this.render(); };
  SithasoWebChart.prototype.setScaleMinima = function (sx, sy) { this._scaleMinimaX = sx; this._scaleMinimaY = sy; this.render(); };
  SithasoWebChart.prototype.setViewPortOffsets = function (l, t, r, b) {
    this._vpOffsets = (l < 0 || t < 0 || r < 0 || b < 0) ? null : { left: l, top: t, right: r, bottom: b };
    this.render();
  };
  SithasoWebChart.prototype.resetViewPortOffsets = function () { this._vpOffsets = null; this.render(); };
  SithasoWebChart.prototype.disableScroll = function () { this._scrollEnabled = false; this.render(); };
  SithasoWebChart.prototype.enableScroll = function () { this._scrollEnabled = true; this.render(); };
  SithasoWebChart.prototype.spin = function (d, from, to, easing) {
    if (this._spinRaf && typeof cancelAnimationFrame === 'function') { cancelAnimationFrame(this._spinRaf); this._spinRaf = 0; }
    if (!d || d <= 0 || typeof requestAnimationFrame !== 'function') {
      this._rotationAngle = to;
      this.render();
      return;
    }
    const startTs = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTs) / d);
      const eased = 1 - Math.pow(1 - t, 3);
      this._rotationAngle = from + (to - from) * eased;
      if (this._chart && (this._chartType === 3 || this._chartType === 6 || this._chartType === 9)) {
        if (this._chartType === 3) this._chart.options.rotation = this._rotationAngle + 90;
        else if (this._chartType === 6 && this._chart.options.scales?.r) this._chart.options.scales.r.startAngle = this._rotationAngle - 270;
        else if (this._chartType === 9 && this._chart.options._b4xPolar) this._chart.options._b4xPolar.rotationAngle = this._rotationAngle;
        this._chart.update('none');
      }
      if (t < 1) this._spinRaf = requestAnimationFrame(step);
      else { this._spinRaf = 0; this._lastPieRotation = this._rotationAngle; }
    };
    this._spinRaf = requestAnimationFrame(step);
  };
  SithasoWebChart.prototype.spinDefault = function (d, from, to) { this.spin(d, from, to, this._animationEasing); };
  SithasoWebChart.prototype.clearHighlight = function () { this._highlightIndex = -1; this._lastStackIndex = -1; this.render(); };
  SithasoWebChart.prototype.selectEntry = function (ds, ei) { this._selectedDS = ds; this._selectedEntry = ei; this._highlightIndex = ei; this._highlightDataSetIndex = ds; this.render(); };
  SithasoWebChart.prototype.clearSelection = function () { this._selectedDS = -1; this._selectedEntry = -1; this._highlightIndex = -1; this._lastStackIndex = -1; this.render(); };
  SithasoWebChart.prototype.clearSelectedPoint = function () { this.clearSelection(); };
  SithasoWebChart.prototype.getSelectedEntry = function () {
    if (this._selectedDS < 0 || !this.dataSets[this._selectedDS]) return {};
    const ds = this.dataSets[this._selectedDS];
    const e = ds.entries[this._selectedEntry];
    return e ? { DataSetIndex: this._selectedDS, EntryIndex: this._selectedEntry, DataSetName: ds.name, X: e.x, Y: e.y } : {};
  };
  SithasoWebChart.prototype.setSelectionHitRadius = function (r) { this._selRadius = Math.max(0, Number(r) || 0); this.render(); };

  // Inspection & export APIs
  SithasoWebChart.prototype.getVersion = function () { return 'SithasoWebCharts 2.0 / Chart.js 4.6.3'; };
  SithasoWebChart.prototype.getNativeChart = function () { return this._chart; };
  SithasoWebChart.prototype.isAnimating = function () { return this._chart ? !!this._chart.animating : false; };
  SithasoWebChart.prototype._exportCompositeDataURL = function (type, quality, targetW, targetH) {
    if (!this._canvas || typeof document === 'undefined') return '';
    const srcCanvas = this._canvas;
    const dom = this._el && this._el._dom;
    const hostEl = dom && dom.host;
    const w = Math.max(1, targetW || (hostEl && hostEl.clientWidth) || srcCanvas.width || 400);
    const h = Math.max(1, targetH || (hostEl && hostEl.clientHeight) || srcCanvas.height || 300);
    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    const ctx = out.getContext('2d');
    const hostRect = hostEl ? hostEl.getBoundingClientRect() : null;
    const canvasRect = srcCanvas.getBoundingClientRect();

    // Card background & rounded clip
    ctx.save();
    if (this._cornerRadius > 0) {
      const r = Math.min(this._cornerRadius, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(r, 0); ctx.arcTo(w, 0, w, h, r); ctx.arcTo(w, h, 0, h, r); ctx.arcTo(0, h, 0, 0, r); ctx.arcTo(0, 0, w, 0, r);
      ctx.closePath();
      ctx.clip();
    }
    if (this._backgroundColor && this._backgroundColor !== 0 && this._backgroundColor !== 'transparent') {
      ctx.fillStyle = toColor(this._backgroundColor);
      ctx.fillRect(0, 0, w, h);
    }

    // Header chrome (Title, Subtitle, Badge) + headless fallback + noData/loading overlay
    const ox = hostRect ? hostRect.left : 0;
    const oy = hostRect ? hostRect.top : 0;
    const sx = hostRect && hostRect.width ? (w / hostRect.width) : 1;
    const sy = hostRect && hostRect.height ? (h / hostRect.height) : 1;
    if (dom) {
      if (this._showTitle && this._title && dom.titleEl) {
        const r = dom.titleEl.getBoundingClientRect();
        ctx.fillStyle = this._titleColor ? toColor(this._titleColor) : '#444444';
        ctx.font = `${this._titleBold ? 'bold ' : '500 '}${(this._titleSize || 12) * sy}px sans-serif`;
        ctx.textBaseline = 'top';
        ctx.textAlign = this._titleGravity === 1 ? 'center' : (this._titleGravity === 2 ? 'right' : 'left');
        const tx = this._titleGravity === 1 ? (r.left - ox + r.width / 2) * sx : (this._titleGravity === 2 ? (r.right - ox) * sx : (r.left - ox) * sx);
        ctx.fillText(this._title, tx, (r.top - oy) * sy);
      }
      if (this._showSubtitle && this._subtitle && dom.subtitleEl) {
        const r = dom.subtitleEl.getBoundingClientRect();
        ctx.fillStyle = this._subtitleColor ? toColor(this._subtitleColor) : '#757575';
        ctx.font = `${this._subtitleBold ? 'bold ' : ''}${(this._subtitleSize || 11) * sy}px sans-serif`;
        ctx.textBaseline = 'top';
        ctx.textAlign = this._subtitleGravity === 1 ? 'center' : (this._subtitleGravity === 2 ? 'right' : 'left');
        const tx = this._subtitleGravity === 1 ? (r.left - ox + r.width / 2) * sx : (this._subtitleGravity === 2 ? (r.right - ox) * sx : (r.left - ox) * sx);
        ctx.fillText(this._subtitle, tx, (r.top - oy) * sy);
      }
      if (this._badgeText && dom.badgeEl) {
        const r = dom.badgeEl.getBoundingClientRect();
        const bx = (r.left - ox) * sx, by = (r.top - oy) * sy, bw = r.width * sx, bh = r.height * sy;
        if (bw > 0 && bh > 0) {
          ctx.fillStyle = this._badgeBackgroundColor ? toColor(this._badgeBackgroundColor) : toColor(0x1E5DD39E);
          const br = Math.min(8 * sy, bh / 2);
          ctx.beginPath();
          ctx.moveTo(bx + br, by); ctx.arcTo(bx + bw, by, bx + bw, by + bh, br); ctx.arcTo(bx + bw, by + bh, bx, by + bh, br); ctx.arcTo(bx, by + bh, bx, by, br); ctx.arcTo(bx, by, bx + bw, by, br);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = this._badgeTextColor ? toColor(this._badgeTextColor) : toColor(0xFF5DD39E);
          ctx.font = `bold ${11 * sy}px sans-serif`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(this._badgeText, bx + bw / 2, by + bh / 2);
        }
      }
      if (this._xTitle && dom.xTitleEl && dom.xTitleEl.style.display !== 'none') {
        const r = dom.xTitleEl.getBoundingClientRect();
        ctx.fillStyle = this._xTitleColor ? toColor(this._xTitleColor) : '#757575';
        ctx.font = `${(this._xTitleSize || 11) * sy}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(this._xTitle, (r.left - ox + r.width / 2) * sx, (r.top - oy + r.height / 2) * sy);
      }
      if (this._yTitle) {
        ctx.fillStyle = this._yTitleColor ? toColor(this._yTitleColor) : '#757575';
        ctx.font = `${(this._yTitleSize || 11) * sy}px sans-serif`;
        if (this._yTitlePosition === 0 && dom.yTopEl && dom.yTopEl.style.display !== 'none') {
          const r = dom.yTopEl.getBoundingClientRect();
          ctx.textAlign = 'left'; ctx.textBaseline = 'top';
          ctx.fillText(this._yTitle, (r.left - ox + 6) * sx, (r.top - oy + 2) * sy);
        } else if (this._yTitlePosition === 2 && dom.yRightEl && dom.yRightEl.style.display !== 'none') {
          const r = dom.yRightEl.getBoundingClientRect();
          ctx.save();
          ctx.translate((r.left - ox + r.width / 2) * sx, (r.top - oy + r.height / 2) * sy);
          ctx.rotate(Math.PI / 2);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(this._yTitle, 0, 0);
          ctx.restore();
        } else if (dom.yLeftEl && dom.yLeftEl.style.display !== 'none') {
          const r = dom.yLeftEl.getBoundingClientRect();
          ctx.save();
          ctx.translate((r.left - ox + r.width / 2) * sx, (r.top - oy + r.height / 2) * sy);
          ctx.rotate(-Math.PI / 2);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(this._yTitle, 0, 0);
          ctx.restore();
        }
      }
    } else if (this._showTitle && this._title) {
      ctx.fillStyle = this._titleColor ? toColor(this._titleColor) : '#444444';
      ctx.font = `${this._titleBold ? 'bold ' : '500 '}${this._titleSize || 12}px sans-serif`;
      ctx.textBaseline = 'top';
      ctx.textAlign = this._titleGravity === 1 ? 'center' : (this._titleGravity === 2 ? 'right' : 'left');
      const tx = this._titleGravity === 1 ? w / 2 : (this._titleGravity === 2 ? w - 12 : 12);
      ctx.fillText(this._title, tx, 8);
    }

    // Chart canvas or empty/loading overlay
    const hasData = this.dataSets.some(d => (d.entries && d.entries.length > 0) || (d.stacks && d.stacks.length > 0)) || this.candles.length > 0;
    const dx = hostRect && canvasRect.width ? (canvasRect.left - ox) * sx : 0;
    const dy = hostRect && canvasRect.height ? (canvasRect.top - oy) * sy : 0;
    const dw = hostRect && canvasRect.width ? canvasRect.width * sx : w;
    const dh = hostRect && canvasRect.height ? canvasRect.height * sy : h;
    if (hasData) {
      ctx.drawImage(srcCanvas, dx, dy, dw, dh);
    } else {
      ctx.fillStyle = '#64748B';
      ctx.font = `${14 * Math.min(sx, sy)}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(this._noDataText || 'No data', dx + dw / 2, dy + dh / 2);
    }
    if (this._loading) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fillRect(dx, dy, dw, dh);
      ctx.fillStyle = '#334155';
      ctx.font = `${13 * Math.min(sx, sy)}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(this._loadingText || 'Loading...', dx + dw / 2, dy + dh / 2);
    }
    ctx.restore();
    return out.toDataURL(type || 'image/png', quality !== undefined ? quality : 1.0);
  };
  SithasoWebChart.prototype.toDataURL = function (type, quality) {
    return this._exportCompositeDataURL(type, quality);
  };
  SithasoWebChart.prototype.getBitmap = function () { return this.toDataURL(); };
  SithasoWebChart.prototype.getBitmapWH = function (width, height) { return this._exportCompositeDataURL('image/png', 1.0, width, height); };
  SithasoWebChart.prototype.exportToPng = function () { return this.getBitmap(); };
  SithasoWebChart.prototype.saveToDownloads = function (fileName, format, quality) {
    const mime = (String(format || '').toLowerCase() === 'jpeg' || String(format || '').toLowerCase() === 'jpg') ? 'image/jpeg' : 'image/png';
    const q = (typeof quality === 'number') ? Math.max(0, Math.min(1, quality / 100)) : 1.0;
    const url = this._exportCompositeDataURL(mime, q);
    if (!url || typeof document === 'undefined') return '';
    const name = fileName || (mime === 'image/jpeg' ? 'chart.jpg' : 'chart.png');
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    return name;
  };
  SithasoWebChart.prototype.saveToGallery = function (title, description) { return !!this.saveToDownloads((title || 'chart') + '.png'); };
  SithasoWebChart.prototype.saveToGalleryEx = function (title, description, format, quality) {
    const ext = (String(format || '').toLowerCase() === 'jpeg' || String(format || '').toLowerCase() === 'jpg') ? '.jpg' : '.png';
    return !!this.saveToDownloads((title || 'chart') + ext, format, quality);
  };
  SithasoWebChart.prototype.saveToPath = function (title, pathOnStorage) {
    const name = (pathOnStorage ? String(pathOnStorage).replace(/[\\/]+$/, '') + '_' : '') + (title || 'chart') + '.png';
    return !!this.saveToDownloads(name);
  };
  SithasoWebChart.prototype.viewImage = function (filePath) { const url = filePath || this.toDataURL(); if (url && typeof window !== 'undefined') { window.open(url, '_blank'); return true; } return false; };
  SithasoWebChart.prototype.getLowestVisibleX = function () {
    if (!this._chart || !this._chart.scales) return 0;
    const sc = (this._chartType === 2) ? this._chart.scales.y : this._chart.scales.x;
    return (sc && sc.min !== undefined) ? sc.min : 0;
  };
  SithasoWebChart.prototype.getHighestVisibleX = function () {
    if (!this._chart || !this._chart.scales) return 0;
    const sc = (this._chartType === 2) ? this._chart.scales.y : this._chart.scales.x;
    return (sc && sc.max !== undefined) ? sc.max : 0;
  };
  SithasoWebChart.prototype.getVisibleXRange = function () { return this.getHighestVisibleX() - this.getLowestVisibleX(); };
  SithasoWebChart.prototype.getZoomX = function () { return (this._chart && typeof this._chart.getZoomLevel === 'function') ? this._chart.getZoomLevel() : 1.0; };
  SithasoWebChart.prototype.getZoomY = function () { return this.getZoomX(); };
  SithasoWebChart.prototype.isFullyZoomedOut = function () { return this.getZoomX() <= 1.0; };
  SithasoWebChart.prototype.isHighlightActive = function () {
    if (this._highlightIndex >= 0) return true;
    const active = this._chart && this._chart.getActiveElements ? this._chart.getActiveElements() : [];
    return active.length > 0;
  };
  SithasoWebChart.prototype.getValuesByTouchPoint = function (x, y, axis) {
    if (!this._chart || !this._chart.scales) return {};
    if (this._chartType === 2) {
      const cat = this._chart.scales.y, val = (axis === 1 && this._chart.scales.xTop) ? this._chart.scales.xTop : this._chart.scales.x;
      return { x: cat ? cat.getValueForPixel(y) : 0, y: val ? val.getValueForPixel(x) : 0 };
    }
    const xs = this._chart.scales.x, ys = (axis === 1 && this._chart.scales.y1) ? this._chart.scales.y1 : this._chart.scales.y;
    return { x: xs ? xs.getValueForPixel(x) : 0, y: ys ? ys.getValueForPixel(y) : 0 };
  };
  SithasoWebChart.prototype.getPixelForValues = function (x, y, axis) {
    if (!this._chart || !this._chart.scales) return {};
    if (this._chartType === 2) {
      const cat = this._chart.scales.y, val = (axis === 1 && this._chart.scales.xTop) ? this._chart.scales.xTop : this._chart.scales.x;
      return { x: val ? val.getPixelForValue(y) : 0, y: cat ? cat.getPixelForValue(x) : 0 };
    }
    const xs = this._chart.scales.x, ys = (axis === 1 && this._chart.scales.y1) ? this._chart.scales.y1 : this._chart.scales.y;
    return { x: xs ? xs.getPixelForValue(x) : 0, y: ys ? ys.getPixelForValue(y) : 0 };
  };
  SithasoWebChart.prototype.getEntryByTouchPoint = function (x, y) {
    if (!this._chart) return {};
    const els = this._chart.getElementsAtEventForMode ? this._chart.getElementsAtEventForMode({ x, y }, 'nearest', { intersect: true }, false) : [];
    if (els && els.length > 0) {
      const el = els[0];
      const val = this._chart.data?.datasets?.[el.datasetIndex]?.data?.[el.index];
      return { seriesindex: el.datasetIndex, entryindex: el.index, value: (typeof val === 'object' && val !== null) ? (val.y !== undefined ? val.y : val.c) : val };
    }
    return {};
  };
  SithasoWebChart.prototype.getDataSetByTouchPoint = function (x, y) { const e = this.getEntryByTouchPoint(x, y); return e.seriesindex !== undefined ? e.seriesindex : -1; };
  SithasoWebChart.prototype.getEntryPosition = function (si, ei, axis) {
    const meta = this._chart && this._chart.getDatasetMeta ? this._chart.getDatasetMeta(si) : null;
    if (meta && meta.data && meta.data[ei]) return { x: meta.data[ei].x || 0, y: meta.data[ei].y || 0 };
    return {};
  };
  SithasoWebChart.prototype.getBarBounds = function (si, ei) {
    const meta = this._chart && this._chart.getDatasetMeta ? this._chart.getDatasetMeta(si) : null;
    if (meta && meta.data && meta.data[ei]) {
      const el = meta.data[ei];
      if (this._chartType === 2) {
        const h = el.height || 0;
        return { left: Math.min(el.x, el.base ?? el.x), right: Math.max(el.x, el.base ?? el.x), top: el.y - h / 2, bottom: el.y + h / 2 };
      }
      const w = el.width || 0;
      return { left: el.x - w / 2, right: el.x + w / 2, top: Math.min(el.y, el.base ?? el.y), bottom: Math.max(el.y, el.base ?? el.y) };
    }
    return {};
  };
  SithasoWebChart.prototype.getSelectedStackIndex = function () { return this._lastStackIndex; };
  SithasoWebChart.prototype.getSelectedAxis = function () { return this._lastAxis; };
  SithasoWebChart.prototype._pieRadarCenter = function () {
    const ca = this._chart && this._chart.chartArea;
    if (!ca) return { x: 0, y: 0, r: 0 };
    const arc0 = this._chart.getDatasetMeta && this._chart.getDatasetMeta(0)?.data?.[0];
    if (arc0 && arc0.x !== undefined) return { x: arc0.x, y: arc0.y, r: arc0.outerRadius || 0 };
    const rs = this._chart.scales && this._chart.scales.r;
    if (rs) return { x: rs.xCenter || (ca.left + ca.right) / 2, y: rs.yCenter || (ca.top + ca.bottom) / 2, r: rs.drawingArea || 0 };
    return { x: (ca.left + ca.right) / 2, y: (ca.top + ca.bottom) / 2, r: Math.min(ca.right - ca.left, ca.bottom - ca.top) / 2 };
  };
  SithasoWebChart.prototype.getIndexForAngle = function (angle) {
    if (!this._chart) return -1;
    const norm = ((angle % 360) + 360) % 360;
    if (this._chartType === 3) {
      const ds = this._chart.data && this._chart.data.datasets && this._chart.data.datasets[0];
      const vals = (ds && ds.data) || [];
      if (!vals.length) return -1;
      const total = vals.reduce((acc, v) => acc + Math.abs(Number(v) || 0), 0);
      if (total <= 0) return -1;
      const rot = ((resolveRotAngleWeb(this._rotationAngle, 3) % 360) + 360) % 360;
      const maxAng = this._maxAngle > 0 ? this._maxAngle : 360;
      const rel = ((norm - rot) % 360 + 360) % 360;
      if (rel > maxAng) return -1;
      let acc = 0;
      for (let i = 0; i < vals.length; i++) {
        acc += (Math.abs(Number(vals[i]) || 0) / total) * maxAng;
        if (rel <= acc) return i;
      }
      return vals.length - 1;
    }
    if (this._chartType === 6) {
      const count = this.labels.length || (this.dataSets[0] && this.dataSets[0].entries.length) || 0;
      if (count <= 0) return -1;
      const sa = 360 / count;
      const rot = ((resolveRotAngleWeb(this._rotationAngle, 6) % 360) + 360) % 360;
      const rel = ((norm - rot + sa / 2) % 360 + 360) % 360;
      return Math.floor(rel / sa) % count;
    }
    if (this._chartType === 9) {
      const count = this.labels.length || (this.dataSets[0] && this.dataSets[0].entries.length) || 0;
      if (count <= 0) return -1;
      const sa = 360 / count;
      const rot = ((resolveRotAngleWeb(this._rotationAngle, 9) % 360) + 360) % 360;
      const rel = ((norm - rot) % 360 + 360) % 360;
      return Math.floor(rel / sa) % count;
    }
    return -1;
  };
  SithasoWebChart.prototype.getAngleForPoint = function (x, y) {
    if (!this._chart || (this._chartType !== 3 && this._chartType !== 6 && this._chartType !== 9)) return 0;
    const c = this._pieRadarCenter();
    let deg = Math.atan2(y - c.y, x - c.x) * (180 / Math.PI);
    if (deg < 0) deg += 360;
    return deg;
  };
  SithasoWebChart.prototype.distanceToCenter = function (x, y) {
    if (!this._chart || (this._chartType !== 3 && this._chartType !== 6 && this._chartType !== 9)) return 0;
    const c = this._pieRadarCenter();
    return Math.hypot(x - c.x, y - c.y);
  };
  SithasoWebChart.prototype.getSliceAngle = function () {
    if (this._chartType !== 6) return 0;
    const count = this.labels.length || (this.dataSets[0] && this.dataSets[0].entries.length) || 0;
    return count > 0 ? 360 / count : 0;
  };
  SithasoWebChart.prototype.getRadarFactor = function () {
    if (this._chartType !== 6 || !this._chart || !this._chart.scales || !this._chart.scales.r) return 0;
    const rs = this._chart.scales.r;
    const yr = this.getRadarYRange();
    return (yr > 0 && rs.drawingArea) ? (rs.drawingArea / yr) : 0;
  };
  SithasoWebChart.prototype.getRadarYRange = function () {
    if (this._chartType !== 6 || !this._chart || !this._chart.scales || !this._chart.scales.r) return 0;
    const rs = this._chart.scales.r;
    return Math.max(0, (rs.max || 0) - (rs.min || 0));
  };
  SithasoWebChart.prototype.getOffsetForDrawingAtPoint = function (posX, posY) {
    if (!this._chart) return { x: 0, y: 0 };
    const w = this._chart.width || 400, h = this._chart.height || 300;
    const ox = posX + 140 > w ? -120 : -60;
    const oy = posY - 40 < 0 ? 12 : -40;
    return { x: ox, y: oy };
  };
  SithasoWebChart.prototype.getFormattedValue = function (v, axis) { return formatNumber(v, this._axisPrefix, this._axisSuffix, this._decimals, this._thousandSeparator); };
  SithasoWebChart.prototype.getFillLinePosition = function (dataSet, dataProvider) { return this._fillBaseline || 0; };
  SithasoWebChart.prototype.getStackedFormattedValue = function (v) { return this.getFormattedValue(v); };

  // Wire all 130+ B4A properties cleanly on prototype with Java clamping & string parsing
  const ALL_B4A_PROPERTIES = [
    'AllowZoom', 'Animate', 'AnimateXYEnabled', 'AnimationDuration', 'AnimationEasing',
    'AxisGranularity', 'AxisLineColor', 'AxisLineWidth', 'AxisMaxLabels', 'AxisMaximum', 'AxisMinLabels', 'AxisMinimum',
    'AxisPrefix', 'AxisSuffix', 'AvoidFirstLastClipping', 'AutomaticallyDisableSliceSpacing',
    'BackgroundColor', 'BadgeBackgroundColor', 'BadgeText',
    'BadgeTextColor', 'BarBorderColor', 'BarBorderWidth', 'BarCornerRadius', 'BarCornerStyle',
    'BarGradient', 'BarShadowColor', 'BarSpace', 'BarWidth', 'BorderColor', 'BorderRadius',
    'BorderWidth', 'CandleBarSpace', 'CandleDecreasingColor', 'CandleIncreasingColor',
    'CandleIncreasingFill', 'CandleNeutralColor', 'CandleShadowColor', 'CandleShadowColorSameAsCandle', 'CandleShadowWidth',
    'CenterOffsetY', 'CenterSubtext', 'CenterText', 'ChartType', 'CircleHoleColor', 'CircleHoleRadius',
    'CircleRadius', 'ClipDataToContent', 'ClipValuesToContent', 'CornerRadius', 'CubicIntensity',
    'DashedHighlightLine', 'DecimationEnabled', 'Decimals', 'DoubleTapZoom', 'DragDecelerationEnabled',
    'DragDecelerationFriction', 'DragEnabled', 'DragOffsetX', 'DragOffsetY', 'DragXEnabled',
    'DragYEnabled', 'DrawAxisLine', 'DrawAxisValues', 'DrawBarShadow', 'DrawBorders',
    'DrawCenterText', 'DrawCirclesEnabled', 'DrawDashedGrid', 'DrawEntryLabels', 'DrawFilledEnabled', 'DrawGrid',
    'DrawGridBackground', 'DrawGridLinesBehindData', 'DrawHighlightCircle', 'DrawHoleEnabled',
    'DrawHorizontalHighlightIndicator', 'DrawLimitLinesBehindData', 'DrawMarkers', 'DrawOrder', 'DrawRoundedSlices',
    'DrawSlicesUnderHole', 'DrawValueAboveBar', 'DrawValues', 'DrawVerticalHighlightIndicator', 'DrawWebEnabled',
    'DrawWholeStack', 'DrawXGrid', 'DrawYGrid', 'DrawZeroLine', 'Elevation', 'EntryLabelColor',
    'ExtraBottomOffset', 'ExtraLeftOffset', 'ExtraRightOffset', 'ExtraTopOffset', 'FillAlpha',
    'FillBaseline', 'FillBaselineEnabled', 'FillColor', 'FillGradient', 'FitBars', 'ForceLabels',
    'GranularityEnabled', 'GridBackgroundColor', 'GridColor', 'GridDashLength',
    'GridDashSpace', 'GridLineWidth', 'GroupSpace', 'HardwareAcceleration', 'HeaderPaddingBottom',
    'HeaderPaddingHorizontal', 'HeaderPaddingTop', 'HighlightAlpha', 'HighlightCircleRadius',
    'HighlightColor', 'HighlightDataSetIndex', 'HighlightFullBar', 'HighlightIndex', 'HighlightLineWidth', 'HighlightPerDrag',
    'HoleColor', 'HoleRadius', 'HorizontalHighlightSpan', 'IgnoreZero', 'InvertedY', 'IsDonut', 'KeepPositionOnRotation',
    'LabelCount', 'LegendDirection', 'LegendDrawInside', 'LegendEnabled', 'LegendFontSize',
    'LegendForm', 'LegendFormSize', 'LegendFormToTextSpace', 'LegendOrientation',
    'LegendPosition', 'LegendStackSpace', 'LegendTextColor', 'LegendXEntrySpace',
    'LegendYEntrySpace', 'LimitLinePosition', 'LineMode', 'LineWidth', 'Loading', 'LoadingText',
    'MaxAngle', 'MaxHighlightDistance', 'MinAngleForSlices', 'MinOffset', 'NoDataText',
    'NormalizeBubbleSize', 'PadAngle', 'Palette', 'PieHighlightColor', 'PieMaxVisibleCount',
    'PillMarkerEnabled', 'PillShape', 'PinchZoom', 'RadialDashed', 'RadarCornerRadius', 'RadarHaloAlpha',
    'RadarHaloFillColor', 'RadarHaloInnerRadius', 'RadarHaloOuterRadius',
    'RadarHaloStrokeColor', 'RadarHaloStrokeWidth', 'RingCenterImage', 'RingCenterImageSize',
    'RingDashLength', 'RingDashSpace', 'RingEndLabels', 'RingGap', 'RingGradient', 'RingLineCap',
    'RingWidth', 'RotationAngle', 'RotationEnabled', 'RoundedSlicesReversed', 'SampleLabels', 'SampleValues',
    'ScaleMinimaX', 'ScaleMinimaY', 'ScaleXEnabled', 'ScaleYEnabled', 'ScatterHoleColor',
    'ScatterHoleRadius', 'ScatterShape', 'ScatterShapeSize', 'ScrollEnabled',
    'SelectionShift', 'ShowCandleBar', 'ShowRightAxis', 'ShowSubtitle', 'ShowTitle',
    'SkipWebLineCount', 'SliceCornerRadius', 'SliceGradient', 'SliceSpace', 'SpaceBottom',
    'SpaceMax', 'SpaceMin', 'SpaceTop', 'StackGap', 'StackLabels', 'StackSectionsRounded',
    'Stacked', 'Subtitle', 'SubtitleBold', 'SubtitleColor', 'SubtitleGravity', 'SubtitleSize',
    'Theme', 'ThousandSeparator', 'Title', 'TitleBold', 'TitleColor', 'TitleGravity',
    'TitleSize', 'TouchEnabled', 'TransparentCircleAlpha', 'TransparentCircleClippedToSlices', 'TransparentCircleColor',
    'TransparentCircleRadius', 'UsePercentValues', 'UseValueColorForLine', 'ValueAlign',
    'ValueAngle', 'ValueFontSize', 'ValueLineColor', 'ValueLinePart1Length',
    'ValueLinePart1OffsetPercentage', 'ValueLinePart2Length', 'ValueLineVariableLength',
    'ValueLineWidth', 'ValueTextColor', 'VerticalHighlightSpan', 'VisibleYRangeMax', 'VisibleYRangeMin', 'WebAlpha',
    'WebColor', 'WebColorInner', 'WebLineWidth', 'WebLineWidthInner', 'XAxisPosition',
    'XLabelAngle', 'XTitle', 'XTitleColor', 'XTitleSize', 'XValuePosition', 'YLabelAngle', 'YLabelPosition',
    'YTitle', 'YTitleColor', 'YTitlePosition', 'YTitleSize', 'YValuePosition',
    'ZeroLineColor', 'ZeroLineWidth', 'AutoScaleMinMax'
  ];

  ALL_B4A_PROPERTIES.forEach(pascal => {
    const camel = pascal.charAt(0).toLowerCase() + pascal.slice(1);
    const backing = '_' + camel;
    const setterName = 'set' + pascal;
    const getterName = 'get' + pascal;

    if (typeof SithasoWebChart.prototype[setterName] !== 'function') {
      SithasoWebChart.prototype[setterName] = function (v) {
        if (pascal === 'BorderRadius') {
          const r = Math.max(0, Number(v) || 0);
          this._borderRadius = r;
          this._sliceCornerRadius = r;
          this._barCornerRadius = r;
        } else if (pascal === 'Palette') {
          this._palette = parseColorList(v);
        } else if (pascal === 'StackLabels') {
          this._stackLabels = toLabelStrings(v);
        } else if (pascal === 'TitleGravity' || pascal === 'SubtitleGravity' || pascal === 'ValueAlign') {
          this[backing] = Math.round(clampNum(v, 0, 2));
        } else if (pascal === 'LegendForm' || pascal === 'LimitLinePosition') {
          this[backing] = Math.round(clampNum(v, 0, 3));
        } else if (pascal === 'LabelCount') {
          this._labelCount = Math.max(2, Math.round(Number(v) || 2));
        } else if (pascal === 'FillAlpha') {
          this._fillAlpha = Math.round(clampNum(v, 0, 255));
          this._hasExplicitFillAlpha = true;
        } else if (pascal === 'ValueFontSize') {
          this._valueFontSize = Number(v);
          this._hasExplicitValueFontSize = true;
        } else if (pascal === 'IsDonut' || pascal === 'DrawHoleEnabled') {
          const on = !!v;
          this._isDonut = on;
          this._drawHoleEnabled = on;
        } else if (pascal === 'HighlightFullBar') {
          this._highlightFullBar = !!v;
          this._hasExplicitHighlightFullBar = true;
        } else if (pascal === 'RotationAngle') {
          const ang = Number(v);
          this._rotationAngle = (v === null || v === undefined || Number.isNaN(ang) || ang <= -999000) ? null : ang;
        } else if (pascal === 'MinOffset') {
          const mo = Number(v);
          this._minOffset = (v === null || v === undefined || Number.isNaN(mo) || mo < 0) ? null : mo;
        } else if (pascal === 'SpaceTop') {
          this._spaceTop = v;
          this._hasExplicitSpaceTop = true;
        } else if (pascal === 'SpaceBottom') {
          this._spaceBottom = v;
          this._hasExplicitSpaceBottom = true;
        } else if (pascal === 'TransparentCircleAlpha' || pascal === 'WebAlpha' || pascal === 'HighlightAlpha' || pascal === 'RadarHaloAlpha') {
          this[backing] = Math.round(clampNum(v, 0, 255));
        } else if (pascal === 'BarCornerStyle') {
          this._barCornerStyle = (v === 1 ? 1 : (v === 2 ? 2 : 0));
        } else if (pascal === 'Animate') {
          this._animate = !!v;
          this._hasExplicitAnimate = true;
        } else if (pascal === 'AnimateXYEnabled') {
          this._animateXYEnabled = !!v;
          if (v && !this._hasExplicitAnimate) this._animate = true;
        } else if (pascal === 'AnimationDuration') {
          this._animationDuration = Math.max(0, Math.round(Number(v) || 0));
          if (this._animationDuration > 0 && this._animationDuration !== 650 && !this._hasExplicitAnimate) this._animate = true;
        } else if (pascal === 'AnimationEasing') {
          this._animationEasing = Math.round(clampNum(v, 0, 27));
          if (!this._hasExplicitAnimate) this._animate = true;
        } else if (pascal === 'RingWidth') {
          this._ringWidth = Math.max(1, Number(v) || 1);
        } else if (pascal === 'RingGap' || pascal === 'RingDashLength' || pascal === 'RingDashSpace' || pascal === 'PadAngle' || pascal === 'RingCenterImageSize') {
          this[backing] = Math.max(0, Number(v) || 0);
        } else if (pascal === 'RingLineCap') {
          this._ringLineCap = (v === 0 ? 0 : 1);
        } else if (pascal === 'XValuePosition' || pascal === 'YValuePosition' || pascal === 'YLabelPosition') {
          this[backing] = (v === 1 ? 1 : 0);
        } else if (pascal === 'AxisMinLabels' || pascal === 'AxisMaxLabels') {
          this[backing] = Math.max(1, Math.round(Number(v) || 1));
        } else if (pascal === 'VerticalHighlightSpan' || pascal === 'HorizontalHighlightSpan') {
          const sp = Math.round(Number(v) || 0);
          this[backing] = (sp < 0 || sp > 2) ? 0 : sp;
        } else {
          this[backing] = v;
        }
        this.render();
      };
    }
    if (typeof SithasoWebChart.prototype[getterName] !== 'function') {
      if (pascal === 'MinOffset') {
        SithasoWebChart.prototype[getterName] = function () { return resolveMinOffsetWeb(this._minOffset, this._chartType); };
      } else if (pascal === 'RotationAngle') {
        SithasoWebChart.prototype[getterName] = function () { return resolveRotAngleWeb(this._rotationAngle, this._chartType); };
      } else if (pascal === 'HighlightFullBar') {
        SithasoWebChart.prototype[getterName] = function () { return this._hasExplicitHighlightFullBar ? !!this._highlightFullBar : (this._chartType === 7); };
      } else {
        SithasoWebChart.prototype[getterName] = function () { return this[backing]; };
      }
    }
    if (!Object.getOwnPropertyDescriptor(SithasoWebChart.prototype, camel)) {
      Object.defineProperty(SithasoWebChart.prototype, camel, {
        get() { return this[getterName](); },
        set(v) { this[setterName](v); },
        configurable: true,
        enumerable: true
      });
    }
    if (pascal !== camel && !Object.getOwnPropertyDescriptor(SithasoWebChart.prototype, pascal)) {
      Object.defineProperty(SithasoWebChart.prototype, pascal, {
        get() { return this[getterName](); },
        set(v) { this[setterName](v); },
        configurable: true,
        enumerable: true
      });
    }
  });

  function toCssDimension(v) {
    if (v === null || v === undefined || v === '') return '';
    if (typeof v === 'number') return Number.isFinite(v) ? (Math.max(0, v) + 'px') : '';
    const s = String(v).trim();
    if (!s) return '';
    return /^-?\d+(?:\.\d+)?$/.test(s) ? (Math.max(0, Number(s)) + 'px') : s;
  }

  function setChartDimension(instance, dim, v) {
    instance['_' + dim] = (v === undefined || v === null || v === '') ? null : v;
    if (instance._el && instance._el.style) {
      instance._el.style[dim] = toCssDimension(v);
    }
    if (instance._chart && typeof instance._chart.resize === 'function') {
      try { instance._chart.resize(); } catch (e) {}
    }
    instance.render();
  }

  function getChartDimension(instance, dim) {
    const clientProp = dim === 'width' ? 'clientWidth' : 'clientHeight';
    const offsetProp = dim === 'width' ? 'offsetWidth' : 'offsetHeight';
    if (instance._el) {
      const rect = instance._el.getBoundingClientRect ? instance._el.getBoundingClientRect() : null;
      const px = instance._el[clientProp] || instance._el[offsetProp] || (rect ? Math.round(rect[dim]) : 0);
      if (px > 0) return px;
      const inlineVal = instance._el.style ? instance._el.style[dim] : '';
      if (inlineVal) {
        const s = inlineVal.trim();
        if (/px$/i.test(s)) {
          const n = parseFloat(s);
          if (Number.isFinite(n)) return n;
        }
        return s;
      }
    }
    const stored = instance['_' + dim];
    if (stored === null || stored === undefined || stored === '') return 0;
    const s = String(stored).trim();
    if (/^-?\d+(?:\.\d+)?(px)?$/i.test(s)) {
      const n = parseFloat(s);
      if (Number.isFinite(n)) return n;
    }
    return stored;
  }

  ['Width', 'Height'].forEach(pascal => {
    const dim = pascal.toLowerCase();
    const setter = 'set' + pascal;
    const getter = 'get' + pascal;
    SithasoWebChart.prototype[setter] = function (v) { setChartDimension(this, dim, v); };
    SithasoWebChart.prototype[getter] = function () { return getChartDimension(this, dim); };
    [dim, pascal].forEach(key => {
      Object.defineProperty(SithasoWebChart.prototype, key, {
        get() { return this[getter](); },
        set(v) { this[setter](v); },
        configurable: true,
        enumerable: true
      });
    });
  });

  // ---- Host UI update (ChartHostView parity) ----
  SithasoWebChart.prototype._updateHostChrome = function (isCartesian, hasData) {
    if (!this._el || !this._el._dom) return;
    const dom = this._el._dom;
    // Card style
    const bg = (this._backgroundColor && this._backgroundColor !== 0 && this._backgroundColor !== 'transparent')
      ? toColor(this._backgroundColor) : 'transparent';
    dom.host.style.backgroundColor = bg;
    dom.host.style.borderRadius = (this._cornerRadius > 0 ? Math.round(this._cornerRadius * 1.5) + 'px' : '0px');
    dom.host.style.overflow = this._cornerRadius > 0 ? 'hidden' : 'visible';
    dom.host.style.boxShadow = this._elevation > 0
      ? `0 ${Math.round(this._elevation * 0.75)}px ${Math.round(this._elevation * 2.0)}px rgba(15,23,42,0.14)`
      : 'none';

    // Header padding
    dom.headerRow.style.padding = `${Math.round(this._headerPaddingTop * 1.65)}px ${Math.round(this._headerPaddingHorizontal * 1.65)}px ${Math.round(this._headerPaddingBottom * 1.5)}px`;

    // Title
    const showTitle = !!(this._showTitle && this._title);
    dom.titleEl.style.display = showTitle ? 'block' : 'none';
    if (showTitle) {
      dom.titleEl.textContent = this._title;
      dom.titleEl.style.color = this._titleColor ? toColor(this._titleColor) : '#444444';
      dom.titleEl.style.fontSize = Math.round((this._titleSize || 12) * 1.72) + 'px';
      dom.titleEl.style.fontWeight = this._titleBold ? '700' : '500';
      dom.titleEl.style.textAlign = this._titleGravity === 1 ? 'center' : (this._titleGravity === 2 ? 'right' : 'left');
    }

    // Subtitle
    const showSub = !!(this._showSubtitle && this._subtitle);
    dom.subtitleEl.style.display = showSub ? 'block' : 'none';
    if (showSub) {
      dom.subtitleEl.textContent = this._subtitle;
      dom.subtitleEl.style.color = this._subtitleColor ? toColor(this._subtitleColor) : '#757575';
      dom.subtitleEl.style.fontSize = Math.round((this._subtitleSize || 11) * 1.65) + 'px';
      dom.subtitleEl.style.fontWeight = this._subtitleBold ? '700' : '400';
      dom.subtitleEl.style.textAlign = this._subtitleGravity === 1 ? 'center' : (this._subtitleGravity === 2 ? 'right' : 'left');
    }

    // Badge (matches Java ChartHostView 0xFF5DD39E / 0x1E5DD39E / 8dp corners)
    const showBadge = !!this._badgeText;
    dom.badgeEl.style.display = showBadge ? 'inline-flex' : 'none';
    if (showBadge) {
      dom.badgeEl.textContent = this._badgeText;
      dom.badgeEl.style.color = this._badgeTextColor ? toColor(this._badgeTextColor) : toColor(0xFF5DD39E);
      dom.badgeEl.style.backgroundColor = this._badgeBackgroundColor ? toColor(this._badgeBackgroundColor) : toColor(0x1E5DD39E);
      dom.badgeEl.style.borderRadius = '14px';
    }

    dom.headerRow.style.display = (showTitle || showSub || showBadge) ? 'flex' : 'none';

    // Axis titles
    const showX = isCartesian && !!this._xTitle;
    const showY = isCartesian && !!this._yTitle;
    const yPos = this._yTitlePosition !== undefined ? this._yTitlePosition : 1;
    dom.yTopEl.style.display = (showY && yPos === 0) ? 'block' : 'none';
    dom.yLeftEl.style.display = (showY && yPos === 1) ? 'flex' : 'none';
    dom.yRightEl.style.display = (showY && yPos === 2) ? 'flex' : 'none';
    if (showY) {
      const yColor = this._yTitleColor ? toColor(this._yTitleColor) : '#757575';
      const ySize = Math.round((this._yTitleSize || 11) * 1.65) + 'px';
      [dom.yTopEl, dom.yLeftText, dom.yRightText].forEach(el => {
        el.textContent = this._yTitle;
        el.style.color = yColor;
        el.style.fontSize = ySize;
      });
    }
    dom.xTitleEl.style.display = showX ? 'block' : 'none';
    if (showX) {
      dom.xTitleEl.textContent = this._xTitle;
      dom.xTitleEl.style.color = this._xTitleColor ? toColor(this._xTitleColor) : '#757575';
      dom.xTitleEl.style.fontSize = Math.round((this._xTitleSize || 11) * 1.65) + 'px';
    }

    // Empty & loading overlays
    dom.noDataEl.style.display = hasData ? 'none' : 'flex';
    if (!hasData) dom.noDataText.textContent = this._noDataText || 'No data';
    dom.loadingEl.style.display = this._loading ? 'flex' : 'none';
    if (this._loading) dom.loadingEl.textContent = this._loadingText || 'Loading...';
    dom.canvas.style.visibility = hasData ? 'visible' : 'hidden';
  };

  // ---- Main Render ----
  SithasoWebChart.prototype.render = function () {
    if (this.suspendRedraw) return;
    if (!this._canvas) return;

    const rawChartType = this._chartType || 0;
    const isPie = (rawChartType === 3);
    const isPolar = (rawChartType === 9);
    const isRadial = (rawChartType === 10);
    const isRadar = (rawChartType === 6);
    const isCartesian = !isPie && !isPolar && !isRadial && !isRadar;
    const fallbackSeriesType = defaultSeriesTypeForChartWeb(rawChartType);
    let chartType = rawChartType;
    if (isCartesian && this.dataSets.length > 0) {
      const kinds = new Set();
      this.dataSets.forEach(d => {
        const dt = normalizeSeriesTypeWeb(d.type) || fallbackSeriesType;
        kinds.add(dt);
      });
      if (rawChartType !== 7) {
        if (kinds.size > 1) {
          chartType = 7;
        } else if (kinds.size === 1) {
          const only = [...kinds][0];
          if (only !== fallbackSeriesType) {
            chartType = (only === 'LINE') ? 0 : (only === 'BAR' ? (rawChartType === 2 ? 2 : 1) : (only === 'SCATTER' ? 4 : (only === 'BUBBLE' ? 5 : (only === 'CANDLE' ? 8 : rawChartType))));
          }
        }
      }
    }
    const type = TYPE_MAP[chartType] || 'line';
    const isCandle = (chartType === 8);
    const pal = this.resolvePalette();

    const hasExplicitStacks = this.dataSets.some(d => d.stacks && d.stacks.length > 0);
    const isMultiSeriesStack = !!(this._stacked && this.dataSets.length > 1 && (chartType === 1 || chartType === 2) && !hasExplicitStacks);
    const hasStacks = hasExplicitStacks || isMultiSeriesStack;
    const hasEntries = this.dataSets.some(d => d.entries && d.entries.length > 0);
    const hasData = hasEntries || hasExplicitStacks || (this.candles && this.candles.length > 0);

    this._updateHostChrome(isCartesian, hasData);

    if (this._chart) {
      try { this._chart.destroy(); } catch (e) {}
      this._chart = null;
    }
    try { const existing = Chart.getChart(this._canvas); if (existing) existing.destroy(); } catch (e) {}

    if (!hasData) return;

    // Effective pill shape defaults (mirrors Java Spec.buildSpec; B4A dp -> ~2x xhdpi CSS px)
    const rawBarRad = (this._barCornerRadius > 0) ? this._barCornerRadius : (this._borderRadius > 0 ? this._borderRadius : 0);
    let effBarCornerRadius = rawBarRad > 0 ? Math.round(rawBarRad * 2) : 0;
    const isStockRoundedDonut = !!(isPie && this._drawRoundedSlices && (this._isDonut || this._drawHoleEnabled) && !(this._sliceCornerRadius > 0) && !(this._padAngle > 0) && !this._sliceGradient);
    const isCustomPieSlices = !!(isPie && !isStockRoundedDonut && (this._sliceCornerRadius > 0 || this._padAngle > 0 || this._sliceGradient));
    let pieSliceSpaceVal = (isPie && this._sliceSpace > 0) ? this._sliceSpace : 0;
    let effStackGap = this._stackGap || 0;
    let effStackRounded = !!this._stackSectionsRounded;
    if (this._pillShape) {
      if (effBarCornerRadius === 0) effBarCornerRadius = 50;
      if (this._stacked) effStackRounded = true;
      if (effStackGap === 0) effStackGap = 5;
    }
    const effBarWidth = pickDef(this._barWidth, 0.85);
    const effInvertedY = !!this._invertedY;

    function resolveBarTipRadius(ctx, rVal) {
      if (!(rVal > 0)) return 0;
      const raw = ctx && ctx.raw;
      const v = (typeof raw === 'object' && raw !== null) ? (raw.y ?? raw.x ?? 0) : (Number(raw) || 0);
      const positiveOut = (v >= 0) !== effInvertedY;
      if (chartType === 2) return positiveOut ? { topRight: rVal, bottomRight: rVal } : { topLeft: rVal, bottomLeft: rVal };
      return positiveOut ? { topLeft: rVal, topRight: rVal } : { bottomLeft: rVal, bottomRight: rVal };
    }

    // Build datasets
    let datasets = [];
    let isGroupedBar = false;
    let resolvedLabels = this.labels.slice();
    if (!resolvedLabels.length && !isPie && !isPolar && !isRadial && chartType !== 4 && chartType !== 5 && this.dataSets[0] && this.dataSets[0].entries.length > 0) {
      resolvedLabels = this.dataSets[0].entries.map((_, i) => String(i));
    }

    if (isPie || isPolar) {
      let pieData = [], pieLabels = [], pieColors = [];
      if (this.dataSets[0] && this.dataSets[0].entries.length > 0) {
        const ds0 = this.dataSets[0];
        const dsColors = (ds0.colors && ds0.colors.length > 0) ? ds0.colors : ((ds0._colors && ds0._colors.length > 0) ? ds0._colors : null);
        pieData = ds0.entries.map(e => (typeof e === 'object' && e !== null && 'y' in e) ? e.y : e);
        pieLabels = resolvedLabels.length ? resolvedLabels : pieData.map((_, i) => 'Item ' + (i + 1));
        pieColors = pieData.map((_, i) => {
          if (ds0._entryColors && ds0._entryColors[i]) return ds0._entryColors[i];
          if (dsColors && dsColors.length > 0) return toColor(dsColors[i % dsColors.length]);
          return toColor(pal[i % pal.length]);
        });
      }
      if (!resolvedLabels.length && pieLabels.length) resolvedLabels = pieLabels;
      let piePlotData = pieData.slice();
      if (isPie && this._minAngleForSlices > 0 && pieData.length > 0) {
        const maxAng = pickDef(this._maxAngle, 360) || 360;
        const tot = pieData.reduce((a, b) => a + Math.max(0, Number(b) || 0), 0);
        if (tot > 0) {
          const minW = (this._minAngleForSlices / maxAng) * tot;
          piePlotData = pieData.map(v => {
            const nv = Math.max(0, Number(v) || 0);
            return (nv > 0 && (nv / tot) * maxAng < this._minAngleForSlices) ? minW : nv;
          });
        }
      }
      const sliceBg = (isPie && this._sliceGradient)
        ? (ctx) => {
            const c = pieColors[ctx.dataIndex % pieColors.length] || '#4285F4';
            const arc = ctx.chart.getDatasetMeta(0)?.data?.[ctx.dataIndex];
            if (!arc || !arc.outerRadius) return c;
            const g = ctx.chart.ctx.createRadialGradient(arc.x, arc.y, arc.innerRadius || 0, arc.x, arc.y, arc.outerRadius);
            g.addColorStop(0, lightenRgba(c, 0.35));
            g.addColorStop(1, c);
            return g;
          }
        : pieColors;
      const cardBorder = (this._backgroundColor && this._backgroundColor !== 0 && this._backgroundColor !== 'transparent')
        ? toColor(this._backgroundColor) : '#FFFFFF';
      let effPieSliceSpace = pieSliceSpaceVal;
      if (isPie && this._automaticallyDisableSliceSpacing && effPieSliceSpace > 0 && piePlotData.length > 0) {
        const ySum = piePlotData.reduce((a, b) => a + Math.abs(Number(b) || 0), 0);
        const minV = Math.min(...piePlotData.map(v => Math.abs(Number(v) || 0)));
        if (ySum > 0 && minV >= 0) {
          const minSliceAngle = (minV / ySum) * (pickDef(this._maxAngle, 360) || 360);
          if (effPieSliceSpace > minSliceAngle) effPieSliceSpace = 0;
        }
      }
      pieSliceSpaceVal = effPieSliceSpace;
      datasets = [{
        label: (this.dataSets[0] && this.dataSets[0].name) || this._title || '',
        data: piePlotData,
        _rawValues: pieData,
        backgroundColor: sliceBg,
        _pieColors: pieColors,
        borderColor: cardBorder,
        borderWidth: isCustomPieSlices ? 0 : (effPieSliceSpace > 0 ? effPieSliceSpace * 1.65 : (this._padAngle || 0) * 1.65),
        borderRadius: isCustomPieSlices ? 0 : (this._sliceCornerRadius > 0 ? this._sliceCornerRadius * 1.4 : (this._drawRoundedSlices ? 12 : 0)),
        hoverOffset: pickDef(this._selectionShift, 9) * 1.65
      }];
    } else if (isRadial) {
      datasets = this.dataSets.map((ds, di) => {
        const rawCol = ds._hasExplicitColor ? ds.color : pal[di % pal.length];
        const baseColor = toColor(rawCol);
        return {
          label: ds.name,
          data: [ds.entries[0] ? (ds.entries[0].y !== undefined ? ds.entries[0].y : ds.entries[0]) : 0],
          backgroundColor: baseColor,
          _baseColor: baseColor,
          _rawColor: rawCol,
          borderWidth: 0
        };
      });
      if (!resolvedLabels.length) resolvedLabels = this.dataSets.map(d => d.name);
    } else {
      const srcDataSets = (this.dataSets.length > 0)
        ? this.dataSets
        : ((isCandle && this.candles && this.candles.length > 0)
          ? [{ name: this._title || 'Stock', entries: this.candles, visible: true, color: 0, _hasExplicitColor: false, type: 'CANDLE' }]
          : []);
      // Normalize bubble sizes when normalizeBubbleSize is enabled
      let maxBubbleR = 1;
      if ((chartType === 5 || chartType === 7) && this._normalizeBubbleSize) {
        srcDataSets.forEach(ds => (ds.entries || []).forEach(e => { if (e && e.r > maxBubbleR) maxBubbleR = e.r; }));
      }
      // Grouped bar math matching Java BarChart.groupBars (supports vertical, horizontal & multi-bar combo)
      const barSeriesTotal = (!this._stacked && !hasExplicitStacks)
        ? srcDataSets.filter(d => !(d.stacks && d.stacks.length > 0) && ((normalizeSeriesTypeWeb(d.type) || fallbackSeriesType) === 'BAR')).length
        : 0;
      isGroupedBar = ((chartType === 1 || chartType === 2 || chartType === 7) && barSeriesTotal > 1 && !this._stacked && !hasExplicitStacks);
      let grpCatPct, grpBarPct;
      if (isGroupedBar) {
        let gs = this._groupSpace, bs = this._barSpace;
        const n = barSeriesTotal;
        let bw = (1 - gs) / n - bs;
        if (bw < 0.05 || gs < 0 || gs > 0.9 || bs < 0) {
          gs = 0.20; bs = 0.05; bw = (1 - gs) / n - bs;
        }
        grpCatPct = Math.max(0.1, 1 - gs);
        grpBarPct = Math.max(0.05, Math.min(1, (bw * n) / grpCatPct));
      }

      const upColor = this._candleIncreasingColor ? toColor(this._candleIncreasingColor) : null;
      const downColor = this._candleDecreasingColor ? toColor(this._candleDecreasingColor) : null;
      const neutralColor = this._candleNeutralColor ? toColor(this._candleNeutralColor) : null;
      const shadowColor = this._candleShadowColor ? toColor(this._candleShadowColor) : null;
      const cShadowWidth = pickDef(this._candleShadowWidth, 1.5);
      const cBarSpace = this._candleBarSpace !== undefined ? this._candleBarSpace : 0.1;

      datasets = [];
      srcDataSets.forEach((ds, di) => {
        if (ds.stacks && ds.stacks.length > 0) {
          const numLayers = Math.max(...ds.stacks.map(st => st.length));
          const customStCols = (ds.colors && ds.colors.length > 0) ? ds.colors : null;
          for (let layer = 0; layer < numLayers; layer++) {
            const label = (this._stackLabels && this._stackLabels[layer]) || (ds.name + ' ' + (layer + 1));
            const rawColor = customStCols ? customStCols[layer % customStCols.length] : pal[layer % pal.length];
            const baseCol = toColor(rawColor);
            const hasPerStackCols = !!(customStCols || ds._entryColors);
            const pickStackRaw = (stIdx) => customStCols
              ? customStCols[(stIdx * numLayers + layer) % customStCols.length]
              : ((ds._entryColors && ds._entryColors[stIdx]) ? ds._entryColors[stIdx] : rawColor);
            const stBgOpt = hasPerStackCols
              ? (this._barGradient
                ? (ctx) => makeBarGradient(ctx, pickStackRaw(ctx.dataIndex), chartType === 2)
                : ds.stacks.map((_, stIdx) => toColor(pickStackRaw(stIdx))))
              : (this._barGradient ? ((ctx) => makeBarGradient(ctx, rawColor, chartType === 2)) : baseCol);
            const stHoverBgOpt = hasPerStackCols
              ? (this._barGradient
                ? (ctx) => makeBarGradient(ctx, pickStackRaw(ctx.dataIndex), chartType === 2)
                : ds.stacks.map((_, stIdx) => toColor(pickStackRaw(stIdx))))
              : undefined;
            const isTopLayer = (layer === numLayers - 1);
            const rVal = effStackRounded ? effBarCornerRadius : (isTopLayer ? effBarCornerRadius : 0);
            const radiusOpt = rVal > 0
              ? (effStackRounded
                ? { topLeft: rVal, topRight: rVal, bottomLeft: rVal, bottomRight: rVal }
                : (ctx) => resolveBarTipRadius(ctx, rVal))
              : 0;
            const stCfg = {
              type: 'bar',
              label,
              _baseColor: baseCol,
              data: ds.stacks.map(st => st[layer] || 0),
              backgroundColor: stBgOpt,
              ...(stHoverBgOpt !== undefined ? { hoverBackgroundColor: stHoverBgOpt } : {}),
              borderColor: (this._barBorderWidth > 0) ? (this._barBorderColor ? toColor(this._barBorderColor) : '#000000') : 'transparent',
              borderWidth: this._barBorderWidth || 0,
              borderRadius: radiusOpt,
              borderSkipped: false,
              barPercentage: effBarWidth,
              stack: 'stack_' + di,
              _isStackedSegment: true,
              _isTopLayer: isTopLayer,
              _layerIndex: layer,
              _stackDi: di,
              yAxisID: (ds.yAxis === 'RIGHT' || ds.axis === 'right') ? 'y1' : 'y'
            };
            if (chartType === 7) {
              const orderStr = (this._drawOrder && String(this._drawOrder).trim()) ? String(this._drawOrder) : 'BAR,BUBBLE,CANDLE,LINE,SCATTER';
              const tokens = orderStr.toUpperCase().split(/[,;\s]+/).filter(Boolean);
              const pos = tokens.indexOf('BAR');
              if (pos >= 0) stCfg.order = tokens.length - pos;
            }
            datasets.push(stCfg);
          }
          return;
        }

        const rawColor = ds._hasExplicitColor ? ds.color : pal[di % pal.length];
        const baseColor = toColor(rawColor);
        const explicitDsNorm = normalizeSeriesTypeWeb(ds.type);
        const fallbackDsLower = (fallbackSeriesType === 'CANDLE') ? 'candlestick' : fallbackSeriesType.toLowerCase();
        const dsTypeLower = explicitDsNorm ? explicitDsNorm.toLowerCase() : (chartType === 7 ? fallbackDsLower : '');
        const effType = dsTypeLower ? (dsTypeLower === 'candle' ? 'candlestick' : dsTypeLower) : type;
        const isBarDs = (effType === 'bar');
        const isLineDs = (effType === 'line');
        const isScatterDs = (effType === 'scatter');
        const isBubbleDs = (effType === 'bubble');
        const isCandleDs = (effType === 'candlestick');

        if (isCandleDs) {
          const dsEntries = (di === 0 && (!ds.entries || ds.entries.length === 0) && this.candles && this.candles.length > 0)
            ? this.candles
            : (ds.entries || []);
          const cData = dsEntries.map((c, idx) => {
            if (Array.isArray(c)) {
              const xVal = resolvedLabels[idx] !== undefined ? resolvedLabels[idx] : idx;
              return { x: xVal, h: c[0], l: c[1], o: c[2], c: c[3] };
            }
            const rawX = (c.x !== undefined) ? c.x : idx;
            const xVal = rawX;
            return { x: xVal, o: c.open !== undefined ? c.open : c.o, h: c.high !== undefined ? c.high : c.h, l: c.low !== undefined ? c.low : c.l, c: c.close !== undefined ? c.close : c.c };
          });
          const dsUp = ds.candleIncreasingColor ? toColor(ds.candleIncreasingColor) : (upColor || baseColor);
          const dsDown = ds.candleDecreasingColor ? toColor(ds.candleDecreasingColor) : (downColor || baseColor);
          const dsShadowSame = !!(this._candleShadowColorSameAsCandle || (!shadowColor && (ds.candleIncreasingColor || ds.candleDecreasingColor)));
          const scaledShadowW = cShadowWidth > 0 ? Math.max(1, cShadowWidth * 1.7) : 0;
          const cCfg = {
            type: 'candlestick',
            label: ds.name,
            data: cData,
            backgroundColor: dsUp || baseColor,
            borderColor: dsUp || baseColor,
            hoverBackgroundColor: dsUp || baseColor,
            hoverBorderColor: dsUp || baseColor,
            color: { up: dsUp, down: dsDown, upBorder: dsUp, downBorder: dsDown, neutral: neutralColor || baseColor, shadow: shadowColor || (dsShadowSame ? null : baseColor), base: baseColor },
            shadowColorSameAsCandle: dsShadowSame,
            borderWidth: scaledShadowW || 2,
            wickWidth: scaledShadowW,
            shadowWidth: scaledShadowW,
            showShadow: cShadowWidth > 0,
            showCandleBar: this._showCandleBar !== false,
            increasingFill: !!this._candleIncreasingFill,
            decreasingFill: this._candleDecreasingFill !== false,
            bodyWidth: Math.max(0.05, Math.min(0.95, 1 - cBarSpace * 2)),
            hidden: ds.visible === false,
            yAxisID: (ds.yAxis === 'RIGHT' || ds.axis === 'right') ? 'y1' : 'y'
          };
          if (chartType === 7) {
            const orderStr = (this._drawOrder && String(this._drawOrder).trim()) ? String(this._drawOrder) : 'BAR,BUBBLE,CANDLE,LINE,SCATTER';
            const tokens = orderStr.toUpperCase().split(/[,;\s]+/).filter(Boolean);
            const pos = tokens.indexOf('CANDLE');
            if (pos >= 0) cCfg.order = tokens.length - pos;
          }
          datasets.push(cCfg);
          return;
        }

        const isCatXAxis = (chartType !== 4 && chartType !== 5);
        const mapCatX = (xv) => (isCatXAxis && typeof xv === 'number' && isFinite(xv) && resolvedLabels[Math.round(xv)] !== undefined && Math.abs(xv - Math.round(xv)) < 1e-4)
          ? resolvedLabels[Math.round(xv)]
          : xv;
        let data;
        if (isScatterDs) {
          const rawPts = this._ignoreZero ? ds.entries.filter(e => Number(e.y) !== 0) : ds.entries;
          data = rawPts.map(e => ({ x: mapCatX(e.x), y: e.y }));
        } else if (isBubbleDs) {
          data = ds.entries.map(e => {
            const rawR = e.r !== undefined ? Number(e.r) : 5;
            const normR = rawR <= 0 ? 0 : (this._normalizeBubbleSize ? Math.max(8, Math.sqrt(rawR / maxBubbleR) * 36) : rawR * 1.85);
            return { x: mapCatX(e.x), y: e.y, r: normR, _rawR: rawR };
          });
        } else {
          data = ds.entries.map(e => {
            const v = (typeof e === 'object' && e !== null && 'y' in e) ? e.y : e;
            return (this._ignoreZero && (isLineDs || isRadar) && Number(v) === 0) ? null : v;
          });
        }

        const isDsFillGrad = !!(ds.fillGradient || (this._fillGradient && isLineDs));
        const shouldFill = !!(ds.fillVisible || isDsFillGrad || this._drawFilledEnabled);
        const alpha = (ds.fillAlpha !== null && ds.fillAlpha !== undefined) ? ds.fillAlpha : pickDef(this._fillAlpha, 85);
        let bgColors = baseColor;
        let borderColors = baseColor;
        let hoverBgOpt = ds._hc ? toColor(ds._hc) : (isBarDs && this._highlightAlpha < 255 ? toColor(rawColor, this._highlightAlpha) : undefined);

        if (isBubbleDs) {
          const bAlpha = (ds.fillAlpha !== null && ds.fillAlpha !== undefined) ? ds.fillAlpha : (this._hasExplicitFillAlpha ? this._fillAlpha : 150);
          if (ds.colors && ds.colors.length > 0) {
            bgColors = data.map((_, idx) => (ds._entryColors && ds._entryColors[idx]) ? toColor(ds._entryColors[idx], bAlpha) : toColor(ds.colors[idx % ds.colors.length], bAlpha));
            borderColors = data.map((_, idx) => (ds._entryColors && ds._entryColors[idx]) || toColor(ds.colors[idx % ds.colors.length]));
          } else if (ds._entryColors) {
            bgColors = data.map((_, idx) => toColor(ds._entryColors[idx] || rawColor, bAlpha));
            borderColors = data.map((_, idx) => ds._entryColors[idx] || baseColor);
          } else {
            bgColors = toColor(rawColor, bAlpha);
          }
        } else if (isBarDs) {
          const hasPer = (ds.colors && ds.colors.length > 0) || !!ds._entryColors;
          if (hasPer) {
            const perColors = (ds.colors && ds.colors.length > 0) ? ds.colors.slice() : [rawColor];
            const pickAt = (idx) => (ds._entryColors && ds._entryColors[idx]) ? ds._entryColors[idx] : perColors[idx % perColors.length];
            bgColors = this._barGradient
              ? (ctx) => makeBarGradient(ctx, pickAt(ctx.dataIndex), chartType === 2)
              : data.map((_, idx) => toColor(pickAt(idx)));
            borderColors = data.map((_, idx) => toColor(pickAt(idx)));
            if (!ds._hc) {
              hoverBgOpt = this._barGradient
                ? (ctx) => makeBarGradient(ctx, pickAt(ctx.dataIndex), chartType === 2)
                : data.map((_, idx) => toColor(pickAt(idx), this._highlightAlpha < 255 ? this._highlightAlpha : 255));
            }
          } else if (this._barGradient) {
            bgColors = (ctx) => makeBarGradient(ctx, rawColor, chartType === 2);
          }
          if (this._barBorderWidth > 0) {
            borderColors = this._barBorderColor ? toColor(this._barBorderColor) : '#000000';
          }
        } else if (shouldFill) {
          const fillRaw = ds.fillColor || this._fillColor || rawColor;
          if (isDsFillGrad && isLineDs) {
            bgColors = (context) => {
              const ca = context.chart.chartArea;
              if (!ca) return toColor(fillRaw, alpha);
              const g = context.chart.ctx.createLinearGradient(0, ca.top, 0, ca.bottom);
              g.addColorStop(0, toColor(fillRaw, (ds.fillAlpha !== null && ds.fillAlpha !== undefined) ? ds.fillAlpha : (this._hasExplicitFillAlpha ? this._fillAlpha : 115)));
              g.addColorStop(1, toColor(fillRaw, 0));
              return g;
            };
          } else {
            bgColors = toColor(fillRaw, alpha);
          }
          if (ds._entryColors || (ds.colors && ds.colors.length > 0)) {
            const perColors = ds.colors || [rawColor];
            borderColors = data.map((_, idx) => toColor((ds._entryColors && ds._entryColors[idx]) || perColors[idx % perColors.length]));
          }
        } else if (ds._entryColors || (ds.colors && ds.colors.length > 0)) {
          const perColors = (ds.colors && ds.colors.length > 0) ? ds.colors : [rawColor];
          bgColors = data.map((_, idx) => toColor((ds._entryColors && ds._entryColors[idx]) || perColors[idx % perColors.length]));
          borderColors = bgColors;
        }

        const mode = (ds.lineMode !== null && ds.lineMode !== undefined && ds.lineMode !== '') ? ds.lineMode : this._lineMode;
        const isCubic = (mode === 2 || mode === 'CUBIC' || mode === 'CUBIC_BEZIER' || mode === 'MODE_CUBIC_BEZIER');
        const isHorizBezier = (mode === 3 || mode === 'HORIZONTAL_BEZIER' || mode === 'MODE_HORIZONTAL_BEZIER');
        const isStepped = (mode === 1 || mode === 'STEPPED' || mode === 'MODE_STEPPED');
        const effCubicIntensity = clampNum(pickDef(ds.cubicIntensity, pickDef(this._cubicIntensity, 0.2)), 0, 1);
        const showPts = (ds.showPoints !== null && ds.showPoints !== undefined) ? ds.showPoints : !!this._drawCirclesEnabled;
        const shapeVal = isBubbleDs
          ? 1
          : ((ds.markerShape !== null && ds.markerShape !== undefined) ? ds.markerShape : (isScatterDs ? this._scatterShape : 1));
        const isRectShape = (shapeVal === 0 || String(shapeVal).toLowerCase() === 'square' || String(shapeVal).toLowerCase() === 'rect');
        const rawPtRadius = isScatterDs
          ? pickDef(ds.pointRadius, pickDef(this._scatterShapeSize, 7.5) * 0.5)
          : (isRadar ? (ds.showPoints === true ? pickDef(ds.pointRadius, 4) : 0) : (showPts ? pickDef(ds.pointRadius, pickDef(this._circleRadius, 4)) : 0));
        const ptRad = rawPtRadius * 1.75 * (isScatterDs && isRectShape ? 1.15 : 1);
        const ptStyle = this._pillMarkerEnabled ? 'rectRot' : resolvePointStyle(shapeVal, ptRad * 2, baseColor);
        const holeRVal = isScatterDs ? this._scatterHoleRadius : this._circleHoleRadius;
        const hasCircleHole = ds.markerFilled === false || (isScatterDs ? (holeRVal > 0) : (holeRVal > 0 && holeRVal < rawPtRadius));
        const bgHost = (this._backgroundColor && this._backgroundColor !== 0 && this._backgroundColor !== 'transparent') ? toColor(this._backgroundColor) : '#FFFFFF';
        const holeColor = isScatterDs
          ? (hasCircleHole ? (this._scatterHoleColor ? toColor(this._scatterHoleColor) : bgHost) : null)
          : (hasCircleHole ? (this._circleHoleColor ? toColor(this._circleHoleColor) : '#FFFFFF') : null);
        const holeBorderW = (holeRVal > 0 && ptRad > 0) ? Math.max(1.5, Math.min(ptRad * 0.85, ptRad - holeRVal * 0.65)) : (holeColor ? 2.8 : 2.2);

        let fillOpt = false;
        if (shouldFill) {
          if (this._fillBaselineEnabled || (ds.fillBaseline !== null && ds.fillBaseline !== undefined && ds.fillBaseline !== 'AUTO')) {
            const baseVal = (ds.fillBaseline !== null && ds.fillBaseline !== undefined && ds.fillBaseline !== 'AUTO') ? Number(ds.fillBaseline) : (this._fillBaseline || 0);
            fillOpt = { value: baseVal };
          } else {
            fillOpt = isRadar ? true : 'origin';
          }
        }

        const isStackedSeries = isMultiSeriesStack || (isBarDs && !!this._stacked);
        const isTopInMulti = isMultiSeriesStack && (di === this.dataSets.length - 1);
        const barRadVal = isMultiSeriesStack ? (effStackRounded ? effBarCornerRadius : (isTopInMulti ? effBarCornerRadius : 0)) : effBarCornerRadius;
        const barCornerRadOpt = isBarDs && barRadVal > 0
          ? ((isMultiSeriesStack ? !effStackRounded : this._barCornerStyle === 1)
            ? (ctx) => resolveBarTipRadius(ctx, barRadVal)
            : barRadVal)
          : (isBarDs ? 0 : undefined);

        const effDash = ds.dashed
          ? [ds.dashLength || 10, ds.dashGap || 10]
          : (ds.lineStyle === 'DASHED' ? [10, 10] : (ds.lineStyle === 'DOTTED' ? [3, 4] : []));

        const ptPerCols = (ds._entryColors || (ds.colors && ds.colors.length > 0))
          ? data.map((_, idx) => toColor((ds._entryColors && ds._entryColors[idx]) || (ds.colors && ds.colors.length ? ds.colors[idx % ds.colors.length] : rawColor)))
          : null;
        const ptBg = isBubbleDs ? bgColors : (holeColor || ptPerCols || baseColor);
        const ptBrd = isBubbleDs ? borderColors : (ptPerCols || baseColor);

        const dsLabel = isMultiSeriesStack && this._stackLabels && this._stackLabels[di] ? this._stackLabels[di] : ds.name;
        const dsCfg = {
          type: dsTypeLower ? effType : undefined,
          label: dsLabel,
          data,
          _baseColor: baseColor,
          borderColor: borderColors,
          backgroundColor: bgColors,
          borderWidth: isBubbleDs ? 0 : (isBarDs ? ((this._barBorderWidth || 0) * 1.5) : pickDef(ds.lineWidth, pickDef(this._lineWidth, 1)) * 1.75),
          borderDash: effDash,
          spanGaps: !!this._ignoreZero,
          pointRadius: ptRad,
          pointHitRadius: Math.max(4, this._selRadius > 0 ? this._selRadius : (this._maxHighlightDistance > 0 ? Math.min(24, this._maxHighlightDistance * 0.05) : 10)),
          pointBackgroundColor: ptBg,
          pointBorderColor: ptBrd,
          pointBorderWidth: isBubbleDs ? 0 : holeBorderW,
          pointStyle: ptStyle,
          // MPAndroidChart drawCubicBezier uses 2*dx*intensity handles; Chart.js tension uses ~0.5*2*dx*tension -> 2x intensity matches
          tension: isRadar ? (this._radarCornerRadius > 0 ? Math.min(0.45, this._radarCornerRadius / 25) : 0) : (isHorizBezier ? 0.4 : (isCubic ? Math.min(0.65, effCubicIntensity * 2) : 0)),
          borderJoinStyle: isRadar && this._radarCornerRadius > 0 ? 'round' : 'miter',
          cubicInterpolationMode: isHorizBezier ? 'monotone' : 'default',
          stepped: isStepped,
          fill: fillOpt,
          hidden: !ds.visible,
          stack: (this._stacked && isBarDs) ? 's' : undefined,
          _isStackedSegment: isMultiSeriesStack || undefined,
          _isTopLayer: isMultiSeriesStack ? isTopInMulti : undefined,
          _layerIndex: isMultiSeriesStack ? di : undefined,
          _stackDi: di,
          borderRadius: barCornerRadOpt,
          borderSkipped: isBarDs ? false : undefined,
          barPercentage: isBarDs ? (isGroupedBar ? grpBarPct : effBarWidth) : undefined,
          categoryPercentage: isBarDs && isGroupedBar ? grpCatPct : undefined,
          hoverBackgroundColor: hoverBgOpt,
          hoverBorderColor: ds._hc ? toColor(ds._hc) : undefined,
          yAxisID: (ds.yAxis === 'RIGHT' || ds.axis === 'right') ? 'y1' : 'y'
        };

        // Combo layer draw order (Java CombinedChart default: BAR, BUBBLE, CANDLE, LINE, SCATTER -> LINE on top of BAR)
        if (chartType === 7) {
          const orderStr = (this._drawOrder && String(this._drawOrder).trim()) ? String(this._drawOrder) : 'BAR,BUBBLE,CANDLE,LINE,SCATTER';
          const tokens = orderStr.toUpperCase().split(/[,;\s]+/).filter(Boolean);
          const dsKind = effType === 'bar' ? 'BAR' : (effType === 'line' ? 'LINE' : (effType === 'scatter' ? 'SCATTER' : (effType === 'candlestick' ? 'CANDLE' : 'BUBBLE')));
          const pos = tokens.indexOf(dsKind);
          if (pos >= 0) dsCfg.order = tokens.length - pos;
        }
        datasets.push(dsCfg);
      });
    }

    function makeBarGradient(ctx, rawCol, isHoriz) {
      const ca = ctx.chart.chartArea;
      if (!ca) return toColor(rawCol);
      const grad = isHoriz
        ? ctx.chart.ctx.createLinearGradient(ca.left, 0, ca.right, 0)
        : ctx.chart.ctx.createLinearGradient(0, ca.bottom, 0, ca.top);
      grad.addColorStop(0, toColor(rawCol));
      grad.addColorStop(1, toColor(rawCol, 90));
      return grad;
    }

    // Scales
    let scales = {};
    const isGridOn = !!this._drawGrid;
    const gridColor = (this._gridColor && this._gridColor !== 0) ? toColor(this._gridColor) : '#888888';
    const customGridDraw = !!(this._drawDashedGrid || this._drawGridLinesBehindData === false);
    const axisLineColor = (this._axisLineColor && this._axisLineColor !== 0) ? toColor(this._axisLineColor) : '#888888';
    const axisLineWidth = pickDef(this._axisLineWidth, 0.5) * 1.5;
    const gridLineW = pickDef(this._gridLineWidth, 0.5) * 1.5;
    const drawAxisLine = !!this._drawAxisLine;
    const drawAxisValues = !!this._drawAxisValues;
    const axisLabelSize = Math.round((this._axisLabelSize || 10) * 1.7);
    let isDarkBg = false;
    if (this._backgroundColor && this._backgroundColor !== 0 && this._backgroundColor !== 'transparent') {
      const mCol = toColor(this._backgroundColor).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (mCol && (0.299 * +mCol[1] + 0.587 * +mCol[2] + 0.114 * +mCol[3]) < 128) isDarkBg = true;
    }
    const axisTickColor = isDarkBg ? '#94A3B8' : '#111827';
    const fmtTick = (v) => formatNumber(v, this._axisPrefix, this._axisSuffix, this._decimals, this._thousandSeparator);

    const anyNonZeroMin = (v) => !isAutoMinVal(v);
    const anyNonZeroMax = (v) => !isAutoMaxVal(v);
    let dataMinL = Infinity, dataMaxL = -Infinity;
    let dataMinR = Infinity, dataMaxR = -Infinity;
    this.dataSets.forEach(d => {
      const isRight = (d.yAxis === 'RIGHT' || d.axis === 'right');
      (d.entries || []).forEach(e => {
        if (typeof e === 'object' && e !== null && (e.h !== undefined || e.high !== undefined) && (e.l !== undefined || e.low !== undefined)) {
          const hi = Number(pickDef(e.h, e.high));
          const lo = Number(pickDef(e.l, e.low));
          if (isFinite(lo) && isFinite(hi)) {
            if (isRight) { dataMinR = Math.min(dataMinR, lo); dataMaxR = Math.max(dataMaxR, hi); }
            else { dataMinL = Math.min(dataMinL, lo); dataMaxL = Math.max(dataMaxL, hi); }
            return;
          }
        }
        const yv = (typeof e === 'object' && e !== null) ? pickDef(e.y, e.close) : e;
        if (typeof yv === 'number' && isFinite(yv)) {
          if (isRight) { dataMinR = Math.min(dataMinR, yv); dataMaxR = Math.max(dataMaxR, yv); }
          else { dataMinL = Math.min(dataMinL, yv); dataMaxL = Math.max(dataMaxL, yv); }
        }
      });
      (d.stacks || []).forEach(st => {
        const sum = st.reduce((a, b) => a + (Number(b) || 0), 0);
        if (isRight) { dataMinR = Math.min(dataMinR, 0, sum); dataMaxR = Math.max(dataMaxR, sum); }
        else { dataMinL = Math.min(dataMinL, 0, sum); dataMaxL = Math.max(dataMaxL, sum); }
      });
    });
    if (isCandle && Array.isArray(this.candles) && this.candles.length) {
      this.candles.forEach(c => {
        const hi = Array.isArray(c) ? Number(c[0]) : Number(pickDef(c.high, c.h));
        const lo = Array.isArray(c) ? Number(c[1]) : Number(pickDef(c.low, c.l));
        if (isFinite(lo) && isFinite(hi)) { dataMinL = Math.min(dataMinL, lo); dataMaxL = Math.max(dataMaxL, hi); }
      });
    }
    const dataMinY = (dataMinL !== Infinity) ? dataMinL : dataMinR;
    const dataMaxY = (dataMaxL !== -Infinity) ? dataMaxL : dataMaxR;
    const allNonNegY = (dataMinY === Infinity) ? true : (dataMinY >= 0);

    if (isRadar) {
      const drawWeb = !!this._drawWebEnabled;
      const webAlphaVal = pickDef(this._webAlpha, 150);
      const webAlphaCss = (webAlphaVal / 255).toFixed(3);
      const webColor = (this._webColor && this._webColor !== 0) ? toColor(this._webColor, webAlphaVal) : `rgba(122,122,122,${webAlphaCss})`;
      const webColorInner = (this._webColorInner && this._webColorInner !== 0) ? toColor(this._webColorInner, webAlphaVal) : (this._webColor ? webColor : `rgba(122,122,122,${webAlphaCss})`);
      const wOuter = Math.max(0.2, pickDef(this._webLineWidth, 1.5));
      const wInner = Math.max(0.2, this._webLineWidthInner > 0 ? this._webLineWidthInner : 0.75);
      const rMinExplicit = anyNonZeroMin(this._axisMinimum) ? this._axisMinimum : undefined;
      const rMaxExplicit = anyNonZeroMax(this._axisMaximum) ? this._axisMaximum : undefined;
      const lblCountR = Math.max(2, this._labelCount || 6);
      const spanR = (isFinite(dataMaxY) && isFinite(dataMinY) && dataMaxY > dataMinY) ? (dataMaxY - dataMinY) : 0;
      const calcMinR = (rMinExplicit !== undefined) ? rMinExplicit : (isFinite(dataMinY) ? (spanR > 0 ? dataMinY - (spanR * (pickDef(this._spaceBottom, 10) / 100)) : dataMinY - 1) : 0);
      const calcMaxR = (rMaxExplicit !== undefined) ? rMaxExplicit : (isFinite(dataMaxY) ? (spanR > 0 ? dataMaxY + (spanR * (pickDef(this._spaceTop, 10) / 100)) : dataMaxY + 1) : 100);
      const radTicks = computeRadarAxisTicks(calcMinR, calcMaxR, lblCountR, !!this._forceLabels, !!(this._axisGranularity > 0 || this._granularityEnabled), this._axisGranularity || 1);
      const rMin = radTicks.length ? radTicks[0].value : rMinExplicit;
      const rMax = radTicks.length ? radTicks[radTicks.length - 1].value : rMaxExplicit;
      const rStep = radTicks.length >= 2 ? Math.abs(radTicks[1].value - radTicks[0].value) : undefined;
      const skipN = Math.max(0, Math.round(this._skipWebLineCount || 0));
      const radRot = resolveRotAngleWeb(this._rotationAngle, 6);
      scales = {
        r: {
          ...(rMin !== undefined ? { min: rMin } : {}),
          ...(rMax !== undefined ? { max: rMax } : {}),
          startAngle: radRot - 270,
          grid: { display: isGridOn && drawWeb, color: webColorInner, lineWidth: wInner },
          angleLines: {
            display: isGridOn && drawWeb,
            color: (ctx) => (skipN > 0 && (ctx.index % (skipN + 1) !== 0)) ? 'transparent' : webColor,
            lineWidth: wOuter
          },
          pointLabels: { color: this._valueTextColor ? toColor(this._valueTextColor) : axisTickColor, font: { size: 16 } },
          afterBuildTicks: radTicks.length ? (scale) => { scale.ticks = radTicks.map(t => ({ value: t.value })); } : undefined,
          ticks: {
            display: drawAxisValues,
            color: this._valueTextColor ? toColor(this._valueTextColor) : axisTickColor,
            font: { size: 14 },
            backdropColor: 'transparent',
            ...(rStep !== undefined ? { stepSize: rStep } : {}),
            callback: (v) => fmtTick(v)
          }
        }
      };
    } else if (isCartesian) {
      const isHoriz = (chartType === 2);
      const drawXGrid = isGridOn && !!this._drawXGrid;
      const drawYGrid = isGridOn && !!this._drawYGrid;
      const hasBarLayer = (chartType === 1 || chartType === 2 || (chartType === 7 && datasets.some(d => d.type === 'bar')));
      const hasNonIntXInCombo = (chartType === 7) && !hasBarLayer && this.dataSets.some(d => (d.entries || []).some(e => typeof e === 'object' && e !== null && isFinite(e.x) && (Math.abs(e.x - Math.round(e.x)) > 1e-4 || this.labels.length === 0)));
      const isLinearX = (chartType === 4 || chartType === 5 || hasNonIntXInCombo);
      const xPos = (this._xAxisPosition === 1 || this._xAxisPosition === 3) ? 'top' : 'bottom';
      const xInside = (this._xAxisPosition === 3 || this._xAxisPosition === 4);
      const yMinProp = this.yRangeSet ? this.yMin : (anyNonZeroMin(this._axisMinimum) ? this._axisMinimum : undefined);
      const yMaxProp = this.yRangeSet ? this.yMax : (anyNonZeroMax(this._axisMaximum) ? this._axisMaximum : undefined);
      const stepSizeVal = (this._axisGranularity > 0 || this._granularityEnabled) ? (this._axisGranularity > 0 ? this._axisGranularity : 1) : undefined;
      const valBeginZero = isCandle ? (yMinProp === undefined ? false : undefined) : ((hasBarLayer && yMinProp === undefined && allNonNegY) ? true : undefined);
      const minLbl = Math.max(1, this._axisMinLabels || 2);
      const maxLbl = Math.max(minLbl, this._axisMaxLabels || 25);
      const effLabelCount = clampNum(this._labelCount || 6, minLbl, maxLbl);
      const valForceLabels = !!(this._forceLabels || (this._labelCount > 0 && this._labelCount !== 6));
      const valAfterBuildTicks = (scale) => {
        if (!scale || scale.min === undefined || scale.max === undefined) return;
        const ticks = computeMpAxisTicks(scale.min, scale.max, effLabelCount, valForceLabels, !!(this._axisGranularity > 0 || this._granularityEnabled), stepSizeVal || 1);
        if (ticks.length) scale.ticks = ticks;
      };
      const yRot = this._yLabelAngle ? clampNum(this._yLabelAngle, -90, 90) : 0;
      const valTickOpts = {
        display: drawAxisValues,
        color: axisTickColor,
        font: { size: axisLabelSize },
        callback: (v) => fmtTick(v),
        autoSkip: false,
        ...(yRot !== 0 ? { minRotation: yRot, maxRotation: yRot } : {}),
        ...(stepSizeVal !== undefined ? { stepSize: stepSizeVal } : {}),
        ...(this._yLabelPosition === 1 ? { mirror: true, padding: -4 } : {})
      };
      const rawXAngle = clampNum(Number(this._xLabelAngle) || 0, -90, 90);
      const xRot = Math.abs(rawXAngle);
      const bubbleLabeledX = ((chartType === 4 || chartType === 5 || hasNonIntXInCombo) && this.labels.length > 0);
      const numericUnlabeledX = (!isHoriz && !isLinearX && this.labels.length === 0 && resolvedLabels.length > 0);
      const catTickOpts = {
        display: drawAxisValues,
        color: axisTickColor,
        font: { size: axisLabelSize },
        autoSkip: (numericUnlabeledX || xRot >= 45 || bubbleLabeledX || (this.labels.length > 0 && this.labels.length <= 12)) ? false : !this._forceLabels,
        align: this._avoidFirstLastClipping ? 'inner' : 'center',
        mirror: xInside,
        minRotation: xRot,
        maxRotation: xRot,
        ...(bubbleLabeledX ? { stepSize: 1 } : {}),
        ...(isLinearX ? {
          callback: (v) => (this.labels.length && this.labels[Math.round(v)] !== undefined && Math.abs(v - Math.round(v)) < 0.01) ? this.labels[Math.round(v)] : fmtTick(v)
        } : {})
      };
      const catAfterUpdate = (rawXAngle > 0) ? (scale) => {
        if (!scale || typeof scale.getLabelItems !== 'function') return;
        const origGet = scale.getLabelItems.bind(scale);
        scale.getLabelItems = (ca) => {
          const items = origGet(ca);
          const rad = (xRot * Math.PI) / 180;
          const isTop = (scale.options && scale.options.position === 'top');
          items.forEach(item => {
            if (item && item.options && !item._b4xFlipped) {
              item._b4xFlipped = true;
              const lh = (item.font && item.font.lineHeight) ? item.font.lineHeight : 14;
              item.options.rotation = rad;
              item.options.textAlign = isTop ? 'right' : 'left';
              if (!isTop && Array.isArray(item.options.translation)) {
                item.options.translation[0] += lh * Math.sin(rad);
              }
            }
          });
          return items;
        };
      } : undefined;

      const topSpace = pickDef(this._spaceTop, 10);
      const botSpace = pickDef(this._spaceBottom, 10);
      const isBubbleDefSpace = (chartType === 5 && yMinProp === undefined && yMaxProp === undefined && !this._hasExplicitSpaceTop && !this._hasExplicitSpaceBottom);
      const effTopSpace = isBubbleDefSpace ? 25 : topSpace;
      const effBotSpace = isBubbleDefSpace ? 25 : botSpace;
      const spanY = (isFinite(dataMaxY) && isFinite(dataMinY) && dataMaxY > dataMinY) ? (dataMaxY - dataMinY) : 0;
      let effYMin = yMinProp, effYMax = yMaxProp;
      if (!isHoriz && spanY > 0) {
        if (effYMax === undefined) effYMax = dataMaxY + (spanY * effTopSpace) / 100;
        if (effYMin === undefined) {
          effYMin = (!isCandle && hasBarLayer && allNonNegY && effBotSpace <= 10) ? 0 : (dataMinY - (spanY * effBotSpace) / 100);
        }
      }
      if (!isHoriz && this._spaceMin > 0 && effYMin === undefined && isFinite(dataMinY)) effYMin = dataMinY - this._spaceMin;
      if (!isHoriz && this._spaceMax > 0 && effYMax === undefined && isFinite(dataMaxY)) effYMax = dataMaxY + this._spaceMax;

      const gracePct = Math.max(effTopSpace !== 10 ? effTopSpace : 0, effBotSpace !== 10 ? effBotSpace : 0);
      const yGrace = (!isHoriz && effYMin === undefined && effYMax === undefined && gracePct > 0) ? `${gracePct}%` : undefined;
      let linXMin = this.xRangeSet ? this.xMin : undefined;
      let linXMax = this.xRangeSet ? this.xMax : undefined;
      if (isHoriz) {
        linXMin = yMinProp; linXMax = yMaxProp;
        if (spanY > 0) {
          if (linXMax === undefined) linXMax = dataMaxY + (spanY * effTopSpace) / 100;
          if (linXMin === undefined) linXMin = (allNonNegY && effBotSpace <= 10) ? 0 : (dataMinY - (spanY * effBotSpace) / 100);
        }
      } else if (isLinearX) {
        let mnX = Infinity, mxX = -Infinity;
        this.dataSets.forEach(d => (d.entries || []).forEach(e => { if (e && isFinite(e.x)) { mnX = Math.min(mnX, e.x); mxX = Math.max(mxX, e.x); } }));
        if (bubbleLabeledX) {
          if (linXMin === undefined) linXMin = (chartType === 5 ? -0.65 : -0.45);
          if (linXMax === undefined) linXMax = this.labels.length - (chartType === 5 ? 0.35 : 0.55);
        } else if (isFinite(mnX) && isFinite(mxX)) {
          const spanX = Math.max(1, mxX - mnX);
          const padMin = this._spaceMin > 0 ? this._spaceMin : (chartType === 5 ? Math.max(0.85, spanX * 0.12) : spanX * 0.08);
          const padMax = this._spaceMax > 0 ? this._spaceMax : (chartType === 5 ? Math.max(0.85, spanX * 0.12) : spanX * 0.08);
          if (linXMin === undefined) linXMin = mnX - padMin;
          if (linXMax === undefined) linXMax = mxX + padMax;
        }
      }

      const xGridDisplay = isHoriz ? drawYGrid : drawXGrid;
      const yGridDisplay = isHoriz ? drawXGrid : drawYGrid;
      const horizPos = (this._xAxisPosition === 1) ? 'top' : 'bottom';
      scales = {
        x: {
          type: isLinearX ? 'linear' : (isHoriz ? 'linear' : 'category'),
          position: isHoriz ? horizPos : xPos,
          ...((!isHoriz && chartType === 1 && !isGroupedBar && !this._fitBars) ? { offset: false } : {}),
          stacked: isHoriz ? !!this._stacked : (!!this._stacked && !hasStacks ? true : !!hasStacks),
          beginAtZero: isHoriz ? valBeginZero : undefined,
          min: isHoriz ? linXMin : linXMin,
          max: isHoriz ? linXMax : linXMax,
          afterBuildTicks: isHoriz ? valAfterBuildTicks : (bubbleLabeledX ? (scale) => {
            scale.ticks = this.labels.map((_, idx) => ({ value: idx }));
          } : (numericUnlabeledX ? (scale) => {
            const n = resolvedLabels.length;
            if (n > 1) {
              const ticks = computeMpAxisTicks(0, n - 1, effLabelCount, valForceLabels, !!(this._axisGranularity > 0 || this._granularityEnabled), stepSizeVal || 1);
              if (ticks.length) scale.ticks = ticks.filter(t => t.value >= 0 && t.value <= n - 1).map(t => ({ value: t.value, label: String(Math.round(t.value)) }));
            }
          } : (isLinearX ? valAfterBuildTicks : undefined))),
          ...(catAfterUpdate ? { afterUpdate: catAfterUpdate } : {}),
          ticks: isHoriz ? valTickOpts : catTickOpts,
          grid: { display: xGridDisplay, drawOnChartArea: xGridDisplay && !customGridDraw, color: gridColor, lineWidth: gridLineW },
          border: { display: drawAxisLine, color: axisLineColor, width: axisLineWidth }
        },
        y: {
          type: isHoriz ? 'category' : 'linear',
          position: 'left',
          ...((isHoriz && !this._fitBars) ? { offset: false } : {}),
          reverse: isHoriz ? !effInvertedY : effInvertedY,
          stacked: isHoriz ? (!!this._stacked || !!hasStacks) : !!this._stacked,
          beginAtZero: isHoriz ? undefined : valBeginZero,
          min: isHoriz ? undefined : effYMin,
          max: isHoriz ? undefined : effYMax,
          grace: yGrace,
          afterBuildTicks: !isHoriz ? valAfterBuildTicks : undefined,
          ticks: isHoriz ? { display: !!(this.labels.length || drawAxisValues), color: axisTickColor, font: { size: axisLabelSize }, autoSkip: false } : valTickOpts,
          grid: { display: yGridDisplay, drawOnChartArea: yGridDisplay && !customGridDraw, color: gridColor, lineWidth: gridLineW },
          border: { display: drawAxisLine, color: axisLineColor, width: axisLineWidth }
        }
      };

      const hasRightDs = this.dataSets.some(d => d.yAxis === 'RIGHT' || d.axis === 'right');
      if (isHoriz && (this._showRightAxis || hasRightDs || this._xAxisPosition === 2)) {
        scales.xTop = {
          type: 'linear', position: 'top',
          beginAtZero: valBeginZero,
          min: linXMin, max: linXMax,
          afterBuildTicks: valAfterBuildTicks,
          ticks: valTickOpts,
          grid: { display: false, drawOnChartArea: false },
          border: { display: drawAxisLine, color: axisLineColor, width: axisLineWidth }
        };
      } else if (this._xAxisPosition === 2 && !isHoriz) {
        scales.xTop = {
          type: isLinearX ? 'linear' : 'category', position: 'top',
          min: linXMin, max: linXMax,
          ...(catAfterUpdate ? { afterUpdate: catAfterUpdate } : {}),
          ticks: catTickOpts,
          grid: { display: false },
          border: { display: drawAxisLine, color: axisLineColor, width: axisLineWidth }
        };
      }

      if (!isHoriz && (this._showRightAxis || hasRightDs)) {
        const hasRBounds = (hasRightDs && isFinite(dataMinR) && isFinite(dataMaxR) && dataMaxR > dataMinR);
        const spanR = hasRBounds ? (dataMaxR - dataMinR) : 0;
        let y1Min = (this.yRangeSet && (this._visibleYAxis === 1 || this._visibleYAxis === 0)) ? this.yMin : yMinProp;
        let y1Max = (this.yRangeSet && (this._visibleYAxis === 1 || this._visibleYAxis === 0)) ? this.yMax : yMaxProp;
        if (hasRightDs) {
          if (y1Max === undefined && hasRBounds && !isCandle) y1Max = dataMaxR + (spanR * effTopSpace) / 100;
          if (y1Min === undefined && hasRBounds && !isCandle) {
            y1Min = (hasBarLayer && dataMinR >= 0 && effBotSpace <= 10) ? 0 : (dataMinR - (spanR * effBotSpace) / 100);
          }
          if (this._spaceMin > 0 && y1Min === undefined && isFinite(dataMinR)) y1Min = dataMinR - this._spaceMin;
          if (this._spaceMax > 0 && y1Max === undefined && isFinite(dataMaxR)) y1Max = dataMaxR + this._spaceMax;
        } else {
          if (y1Min === undefined) y1Min = effYMin;
          if (y1Max === undefined) y1Max = effYMax;
        }
        const valBeginZeroR = hasRightDs ? (isCandle ? (y1Min === undefined ? false : undefined) : ((hasBarLayer && y1Min === undefined && dataMinR >= 0) ? true : undefined)) : valBeginZero;
        scales.y1 = {
          type: 'linear',
          position: 'right',
          reverse: effInvertedY,
          beginAtZero: valBeginZeroR,
          min: y1Min,
          max: y1Max,
          grace: (!hasRightDs || (y1Min === undefined && y1Max === undefined)) ? yGrace : undefined,
          afterBuildTicks: valAfterBuildTicks,
          ticks: valTickOpts,
          grid: { display: false, drawOnChartArea: false },
          border: { display: drawAxisLine, color: axisLineColor, width: axisLineWidth }
        };
      }
    }

    // Limit lines & areas (HorizontalBar thresholds run vertically across X value scale)
    const annotations = [];
    const posToAlign = (pos) => {
      if (pos === 1) return { xAdjust: 0, yAdjust: 19, position: 'start' };
      if (pos === 2) return { xAdjust: 0, yAdjust: -19, position: 'end' };
      if (pos === 3) return { xAdjust: 0, yAdjust: 19, position: 'end' };
      return { xAdjust: 0, yAdjust: -19, position: 'start' };
    };
    this.limitLines.forEach(l => {
      const a = posToAlign(l.position !== undefined ? l.position : this._limitLinePosition);
      annotations.push({
        type: 'line',
        ...(chartType === 2 ? { xMin: l.value, xMax: l.value } : { yMin: l.value, yMax: l.value }),
        borderColor: toColor(l.color),
        borderWidth: (l.lineWidth || 2) * 1.65,
        borderDash: l.dashed ? [14, 14] : [],
        drawTime: this._drawLimitLinesBehindData ? 'beforeDatasetsDraw' : 'afterDatasetsDraw',
        label: {
          display: !!l.label,
          content: l.label || '',
          position: a.position,
          xAdjust: a.xAdjust,
          yAdjust: a.yAdjust,
          backgroundColor: 'transparent',
          color: toColor(l.color),
          font: { size: 18, weight: 'bold' },
          padding: 2
        }
      });
    });
    this.limitAreas.forEach(a => {
      annotations.push({
        type: 'box',
        ...(chartType === 2 ? { xMin: a.min, xMax: a.max } : { yMin: a.min, yMax: a.max }),
        backgroundColor: toColor(a.color || 0x334285F4),
        borderWidth: 0,
        drawTime: this._drawLimitLinesBehindData ? 'beforeDatasetsDraw' : 'afterDatasetsDraw'
      });
    });

    // Legend visibility & style (matches Java applyCommon exact LEGEND_AUTO logic)
    const isLegendVisible = (this._legendEnabled === 0)
      ? ((this.dataSets.length > 1 || hasStacks) && !isRadial)
      : (this._legendEnabled === 2 ? false : true);
    const posMap = ['right', 'left', 'bottom', 'top'];
    let legPos = typeof this._legendPosition === 'number' ? (posMap[this._legendPosition] || 'bottom') : (String(this._legendPosition || 'bottom').toLowerCase());
    if (this._legendOrientation === 1 && (legPos === 'left' || legPos === 'right')) legPos = 'bottom';
    else if (this._legendOrientation === 2 && (legPos === 'top' || legPos === 'bottom')) legPos = 'right';
    const legAlign = 'center';
    const defaultForm = (chartType === 0) ? 'line' : ((chartType === 1 || chartType === 2 || chartType === 8) ? 'rect' : 'circle');
    const formMap = [defaultForm, 'rect', 'circle', 'line'];
    const legPointStyle = formMap[this._legendForm !== undefined ? this._legendForm : 1] || 'rect';

    const chartJsType = isPolar ? 'b4xPolarArea' : type;

    const hasOutsidePie = isPie && ((this._drawEntryLabels && this._xValuePosition === 1) || (this._drawValues && this._yValuePosition === 1));
    const effMinOff = resolveMinOffsetWeb(this._minOffset, chartType) * 1.5;
    const baseLeftOff = this._vpOffsets ? this._vpOffsets.left : Math.max(effMinOff, (this._extraLeftOffset || 0) * 1.5);
    const baseTopOff = this._vpOffsets ? this._vpOffsets.top : Math.max(effMinOff, (this._extraTopOffset || 0) * 1.5);
    const baseRightOff = this._vpOffsets ? this._vpOffsets.right : Math.max(effMinOff, (this._extraRightOffset || 0) * 1.5);
    const baseBotOff = this._vpOffsets ? this._vpOffsets.bottom : Math.max(effMinOff, (this._extraBottomOffset || 0) * 1.5);
    const autoScaleRange = (ch) => {
      if (!this._autoScaleMinMax || !ch || !ch.scales || !ch.scales.x || !ch.scales.y) return;
      const xMinIdx = Math.max(0, Math.floor(ch.scales.x.min));
      const xMaxIdx = Math.ceil(ch.scales.x.max);
      let mn = Infinity, mx = -Infinity;
      ch.data.datasets.forEach(d => {
        for (let i = xMinIdx; i <= xMaxIdx && i < d.data.length; i++) {
          const val = d.data[i];
          const v = (typeof val === 'object' && val !== null) ? (val.y ?? val.c ?? val.h) : val;
          if (typeof v === 'number' && isFinite(v)) { mn = Math.min(mn, v); mx = Math.max(mx, v); }
        }
      });
      if (isFinite(mn) && isFinite(mx) && mx > mn) {
        ch.options.scales.y.min = mn - (mx - mn) * 0.08;
        ch.options.scales.y.max = mx + (mx - mn) * 0.08;
        ch.update('none');
      }
    };

    const effAnimDur = pickDef(this._animationDuration, 650);
    const totalXSpan = resolvedLabels.length > 1 ? resolvedLabels.length - 1 : 1;
    const xZoomLimits = {};
    if (this._scaleMinimaX > 1 && totalXSpan > 0) xZoomLimits.minRange = Math.max(1, totalXSpan / this._scaleMinimaX);
    if (this._visXMin > 0) xZoomLimits.minRange = Math.max(xZoomLimits.minRange || 0, this._visXMin);
    if (this._visXMax > 0) xZoomLimits.maxRange = this._visXMax;
    const yZoomLimits = {};
    if (this._visYMin > 0) yZoomLimits.minRange = this._visYMin;
    if (this._visYMax > 0) yZoomLimits.maxRange = this._visYMax;

    const dlFontSize = Math.round((this._valueFontSize || 10) * 1.65);
    const formatDataLabel = (value, ctx) => {
      if (hasStacks && !this._drawWholeStack && ctx.dataset._isTopLayer) {
        const idx = ctx.dataIndex;
        const total = ctx.chart.data.datasets.reduce((sum, d) => sum + (Number(d.data[idx]) || 0), 0);
        return fmtTick(total);
      }
      if (typeof value === 'object' && value !== null && value._rawR !== undefined) {
        return fmtTick(value._rawR);
      }
      const v = (typeof value === 'object' && value !== null) ? (value.y ?? value.c ?? 0) : value;
      if (v === 0 && this._ignoreZero) return '';
      return fmtTick(v);
    };
    // Match SithasoMPACharts anchorSegmentLabelX / CustomBarChartRenderer for in-segment bar labels
    const resolveBarInSegmentLayout = (ctx) => {
      if (this._valueAlign !== 0 && this._valueAlign !== 2) return { anchor: 'center', align: 'center', offset: 0 };
      const el = ctx.chart && ctx.chart.getDatasetMeta ? ctx.chart.getDatasetMeta(ctx.datasetIndex)?.data?.[ctx.dataIndex] : null;
      if (!el) return { anchor: 'center', align: 'center', offset: 0 };
      const isHorizEl = !!(el.horizontal || chartType === 2);
      const segW = isHorizEl ? Math.abs((el.x ?? 0) - (el.base ?? 0)) : Math.abs(el.width ?? 0);
      const lblText = String(formatDataLabel(ctx.dataset.data[ctx.dataIndex], ctx));
      let textW = lblText.length * dlFontSize * 0.6;
      const c2d = ctx.chart && ctx.chart.ctx;
      if (c2d && typeof c2d.measureText === 'function') {
        c2d.save();
        c2d.font = `600 ${dlFontSize}px sans-serif`;
        textW = c2d.measureText(lblText).width;
        c2d.restore();
      }
      if (segW < textW + 12) return { anchor: 'center', align: 'center', offset: 0 };
      if (isHorizEl) {
        return this._valueAlign === 0
          ? { anchor: 'start', align: 'right', offset: 2 }
          : { anchor: 'end', align: 'left', offset: 2 };
      }
      const halfW = segW / 2;
      return this._valueAlign === 0
        ? { anchor: 'center', align: 'right', offset: -halfW + 2 }
        : { anchor: 'center', align: 'left', offset: -halfW + 2 };
    };
    const resolveBarTipValueLayout = (ctx) => {
      const el = ctx?.chart?.getDatasetMeta?.(ctx.datasetIndex)?.data?.[ctx.dataIndex];
      const isHorizEl = !!(el?.horizontal || chartType === 2);
      const rawVal = ctx?.dataset?.data?.[ctx.dataIndex];
      const numVal = (typeof rawVal === 'object' && rawVal !== null) ? Number(rawVal.y ?? rawVal.c ?? 0) : Number(rawVal);
      const hasCoords = el && el.base !== undefined && (isHorizEl ? el.x !== undefined : el.y !== undefined);
      const isNeg = hasCoords ? (isHorizEl ? (el.x < el.base) : (el.y > el.base)) : (numVal < 0);
      if (isHorizEl) {
        return isNeg ? { anchor: 'start', align: 'left' } : { anchor: 'end', align: 'right' };
      }
      return isNeg ? { anchor: 'start', align: 'bottom' } : { anchor: 'end', align: 'top' };
    };

    this._panBaseX = null; this._panBaseY = null;
    const cfg = {
      type: chartJsType,
      data: { labels: resolvedLabels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: chartType === 2 ? 'y' : 'x',
        ...(this._clipDataToContent === false ? { clip: false } : {}),
        layout: {
          padding: {
            left: hasOutsidePie && !this._vpOffsets ? Math.max(baseLeftOff, 110) : baseLeftOff,
            top: hasOutsidePie && !this._vpOffsets ? Math.max(baseTopOff, 36) : baseTopOff,
            right: hasOutsidePie && !this._vpOffsets ? Math.max(baseRightOff, 110) : baseRightOff,
            bottom: hasOutsidePie && !this._vpOffsets ? Math.max(baseBotOff, 36) : baseBotOff
          }
        },
        interaction: {
          mode: ((this._hasExplicitHighlightFullBar ? this._highlightFullBar : (chartType === 7)) && (hasStacks || this._stacked)) ? 'index' : 'nearest',
          intersect: !this._highlightPerDrag
        },
        ...buildChartAnimConfig(chartType, (this._animate && effAnimDur > 0) ? (this._animateXYEnabled ? 'xy' : 'y') : null, effAnimDur, effAnimDur, this._animationEasing, this._animationEasing, this._animationEasing),
        onClick: (ev, els) => {
          if (!this._touchEnabled || this._suppressValueClick) {
            this._suppressValueClick = false;
            return;
          }
          if (els && els.length > 0) {
            const el = els[0];
            const dsObj = datasets[el.datasetIndex];
            const realDs = (dsObj && dsObj._stackDi !== undefined) ? dsObj._stackDi : el.datasetIndex;
            if (this.dataSets[realDs] && this.dataSets[realDs]._he === false) return;
            const d = dsObj?.data?.[el.index];
            const val = (typeof d === 'object' && d !== null) ? (d.y ?? d.c ?? 0) : d;
            const sIdx = (dsObj && dsObj._layerIndex !== undefined) ? dsObj._layerIndex : -1;
            const axIdx = (dsObj && dsObj.yAxisID === 'y1') ? 1 : 0;
            this._selectedDS = realDs;
            this._selectedEntry = el.index;
            this._highlightIndex = el.index;
            this._highlightDataSetIndex = realDs;
            this._lastStackIndex = sIdx;
            this._lastAxis = axIdx;
            const payload = { SeriesIndex: realDs, EntryIndex: el.index, Value: val, dataSetIndex: realDs, entryIndex: el.index, value: val };
            this._emit('valueselected', payload);
            this._emit('valueselectedex', { ...payload, StackIndex: sIdx, Axis: axIdx, stackIndex: sIdx, axis: axIdx });
          } else {
            this._selectedDS = -1;
            this._selectedEntry = -1;
            this._highlightIndex = -1;
            this._lastStackIndex = -1;
            this._emit('nothingselected', {});
          }
        },
        plugins: {
          title: { display: false },
          legend: {
            display: isLegendVisible,
            position: legPos,
            align: legAlign,
            rtl: this._legendDirection === 2,
            labels: {
              color: this._legendTextColor ? toColor(this._legendTextColor) : '#334155',
              font: { size: Math.max(1, Math.round(pickDef(this._legendFontSize, 10) * 1.68)) },
              boxWidth: Math.max(0, Math.round(pickDef(this._legendFormSize, 8) * 1.68)),
              boxHeight: Math.max(0, Math.round(pickDef(this._legendFormSize, 8) * 1.68)),
              usePointStyle: this._legendForm !== 1,
              pointStyle: legPointStyle,
              padding: Math.max(8, Math.round((pickDef(this._legendXEntrySpace, 6) + pickDef(this._legendFormToTextSpace, 5) + pickDef(this._legendYEntrySpace, 0) + Math.max(0, pickDef(this._legendStackSpace, 3) - 3)) * 1.5)),
              ...(this.customLegendLabels && this.customLegendLabels.length > 0 ? {
                generateLabels: () => this.customLegendLabels.map((lbl, idx) => ({
                  text: lbl,
                  fillStyle: toColor((this.customLegendColors && this.customLegendColors[idx]) || pal[idx % pal.length]),
                  strokeStyle: toColor((this.customLegendColors && this.customLegendColors[idx]) || pal[idx % pal.length]),
                  hidden: false,
                  index: idx
                }))
              } : (isRadial ? {
                generateLabels: () => datasets.map((ds, idx) => ({
                  text: ds.label || ('Ring ' + (idx + 1)),
                  fillStyle: ds._baseColor || '#4285F4',
                  strokeStyle: ds._baseColor || '#4285F4',
                  hidden: false,
                  datasetIndex: idx
                }))
              } : ((isPie && this._sliceGradient) ? {
                generateLabels: (chart) => {
                  const cols = chart.data.datasets[0]?._pieColors || [];
                  return (chart.data.labels || []).map((lbl, idx) => ({
                    text: lbl,
                    fillStyle: cols[idx] || '#4285F4',
                    strokeStyle: cols[idx] || '#4285F4',
                    hidden: false,
                    index: idx
                  }));
                }
              } : (!isPie && !isPolar ? {
                generateLabels: (chart) => {
                  const def = Chart.defaults.plugins.legend.labels.generateLabels(chart);
                  def.forEach(item => {
                    const ds = chart.data.datasets[item.datasetIndex];
                    if (!ds) return;
                    const solid = ds._baseColor || (typeof ds.borderColor === 'string' && ds.borderColor !== 'transparent' ? ds.borderColor : null);
                    if (solid && (ds.type !== 'bar' || ds._isStackedSegment)) {
                      item.fillStyle = solid;
                      item.strokeStyle = solid;
                    }
                  });
                  return def;
                }
              } : {}))))
            }
          },
          tooltip: {
            enabled: !!this._touchEnabled && !!this._drawMarkers,
            backgroundColor: this._pillMarkerEnabled && this._badgeBackgroundColor ? toColor(this._badgeBackgroundColor) : 'rgba(15,23,42,0.88)',
            titleColor: this._pillMarkerEnabled && this._badgeTextColor ? toColor(this._badgeTextColor) : '#FFFFFF',
            bodyColor: this._pillMarkerEnabled && this._badgeTextColor ? toColor(this._badgeTextColor) : '#FFFFFF',
            cornerRadius: this._pillMarkerEnabled ? 12 : 6
          },
          datalabels: {
            display: (ctx) => {
              if (isPie || isPolar || isRadial) return false;
              if (this._pieMaxVisibleCount > 0 && ctx.dataset.data && ctx.dataset.data.length > this._pieMaxVisibleCount) return false;
              if (hasStacks && !this._drawWholeStack && !ctx.dataset._isTopLayer) return false;
              const realDi = pickDef(ctx.dataset._stackDi, ctx.datasetIndex);
              const dso = this.dataSets[realDi];
              if (dso && dso.showValues !== null && dso.showValues !== undefined) return !!dso.showValues;
              return !!this._drawValues;
            },
            color: (ctx) => {
              const realDi = pickDef(ctx.dataset._stackDi, ctx.datasetIndex);
              const dso = this.dataSets[realDi];
              if (dso && dso.valueTextColor) return toColor(dso.valueTextColor);
              if (this._valueTextColor) return toColor(this._valueTextColor);
              const isBarEl = (ctx.dataset.type === 'bar' || (!ctx.dataset.type && (chartType === 1 || chartType === 2)));
              return (isBarEl && !this._drawValueAboveBar) ? '#FFFFFF' : '#334155';
            },
            font: (ctx) => {
              const realDi = pickDef(ctx.dataset._stackDi, ctx.datasetIndex);
              const dso = this.dataSets[realDi];
              const fs = (dso && dso.valueFontSize > 0) ? Math.round(dso.valueFontSize * 1.65) : dlFontSize;
              return { size: fs, weight: '600' };
            },
            rotation: this._valueAngle || 0,
            align: (ctx) => {
              const dsType = ctx && ctx.dataset && ctx.dataset.type;
              if (dsType === 'bubble' || (!dsType && chartType === 5)) return 'center';
              const isBarEl = (dsType === 'bar' || (!dsType && (chartType === 1 || chartType === 2)));
              if (isBarEl) {
                return this._drawValueAboveBar ? resolveBarTipValueLayout(ctx).align : resolveBarInSegmentLayout(ctx).align;
              }
              if (this._valueAlign === 0) return 'left';
              if (this._valueAlign === 2) return 'right';
              return 'top';
            },
            anchor: (ctx) => {
              const dsType = ctx && ctx.dataset && ctx.dataset.type;
              if (dsType === 'bubble' || (!dsType && chartType === 5)) return 'center';
              const isBarEl = (dsType === 'bar' || (!dsType && (chartType === 1 || chartType === 2)));
              if (isBarEl) {
                return this._drawValueAboveBar ? resolveBarTipValueLayout(ctx).anchor : resolveBarInSegmentLayout(ctx).anchor;
              }
              return 'center';
            },
            offset: (ctx) => {
              const dsType = ctx && ctx.dataset && ctx.dataset.type;
              const isBarEl = (dsType === 'bar' || (!dsType && (chartType === 1 || chartType === 2)));
              if (isBarEl && !this._drawValueAboveBar) return resolveBarInSegmentLayout(ctx).offset;
              return 2;
            },
            clamp: true,
            clip: !!this._clipValuesToContent,
            formatter: formatDataLabel
          },
          zoom: {
            limits: {
              ...(Object.keys(xZoomLimits).length ? { x: xZoomLimits } : {}),
              ...(Object.keys(yZoomLimits).length ? { y: yZoomLimits } : {})
            },
            zoom: {
              wheel: { enabled: !!this._touchEnabled && !!this._allowZoom && (!!this._scaleXEnabled || !!this._scaleYEnabled) },
              pinch: { enabled: !!this._touchEnabled && !!this._allowZoom && !!this._pinchZoom },
              mode: (this._scaleXEnabled && this._scaleYEnabled) ? 'xy' : (this._scaleXEnabled ? 'x' : 'y'),
              onZoomStart: () => { this._emit('gesturestart', { gesture: 4 }); },
              onZoom: ({ chart }) => {
                const lvl = chart.getZoomLevel ? chart.getZoomLevel() : 1;
                this._emit('chartscaled', { scaleX: lvl, scaleY: lvl });
              },
              onZoomComplete: ({ chart }) => {
                autoScaleRange(chart);
                this._emit('gestureend', { gesture: 4 });
              }
            },
            pan: {
              enabled: !!this._touchEnabled && !!this._dragEnabled && !!this._scrollEnabled,
              mode: (this._dragXEnabled && this._dragYEnabled) ? 'xy' : (this._dragXEnabled ? 'x' : 'y'),
              threshold: this._dragDecelerationEnabled ? Math.max(1, Math.round((1 - (this._dragDecelerationFriction || 0.9)) * 40)) : 8,
              onPanStart: ({ chart }) => {
                this._panBaseX = chart.scales?.x?.min ?? 0;
                this._panBaseY = chart.scales?.y?.min ?? 0;
                this._emit('gesturestart', { gesture: 1 });
              },
              onPan: ({ chart }) => {
                const curX = chart.scales?.x?.min ?? 0;
                const curY = chart.scales?.y?.min ?? 0;
                const dX = this._panBaseX !== null && this._panBaseX !== undefined ? (curX - this._panBaseX) : 0;
                const dY = this._panBaseY !== null && this._panBaseY !== undefined ? (curY - this._panBaseY) : 0;
                this._panBaseX = curX; this._panBaseY = curY;
                this._emit('charttranslated', { dX, dY });
              },
              onPanComplete: ({ chart }) => {
                this._panBaseX = null; this._panBaseY = null;
                autoScaleRange(chart);
                this._emit('gestureend', { gesture: 1 });
              }
            }
          },
          annotation: { annotations },
          decimation: { enabled: !!this._decimationEnabled, algorithm: 'min-max' }
        },
        scales,
        _b4x: {
          chartType,
          hasStacks,
          effStackGap,
          drawGrid: isGridOn,
          drawXGrid: isGridOn && !!this._drawXGrid,
          drawYGrid: isGridOn && !!this._drawYGrid,
          gridColor: this._gridColor,
          gridLineWidth: this._gridLineWidth,
          drawDashedGrid: !!this._drawDashedGrid,
          gridDashLength: this._gridDashLength,
          gridDashSpace: this._gridDashSpace,
          drawGridLinesBehindData: this._drawGridLinesBehindData !== false,
          drawGridBackground: !!this._drawGridBackground,
          gridBackgroundColor: this._gridBackgroundColor,
          drawBorders: !!this._drawBorders,
          borderColor: this._borderColor,
          borderWidth: this._borderWidth,
          drawZeroLine: !!this._drawZeroLine,
          drawAxisLine: !!this._drawAxisLine,
          zeroLineColor: this._zeroLineColor,
          zeroLineWidth: this._zeroLineWidth,
          drawBarShadow: !!this._drawBarShadow,
          barShadowColor: this._barShadowColor,
          effBarCornerRadius,
          verticalHighlightSpan: this._verticalHighlightSpan || 0,
          horizontalHighlightSpan: this._horizontalHighlightSpan || 0,
          transparentCircleClippedToSlices: !!this._transparentCircleClippedToSlices,
          drawHighlightCircle: !!this._drawHighlightCircle,
          highlightCircleRadius: this._highlightCircleRadius,
          highlightColor: this._highlightColor,
          highlightLineWidth: this._highlightLineWidth,
          drawHorizontalHighlightIndicator: this._drawHorizontalHighlightIndicator !== false,
          drawVerticalHighlightIndicator: this._drawVerticalHighlightIndicator !== false,
          radarHaloFillColor: this._radarHaloFillColor,
          radarHaloStrokeColor: this._radarHaloStrokeColor,
          radarHaloAlpha: this._radarHaloAlpha,
          radarHaloInnerRadius: this._radarHaloInnerRadius,
          radarHaloOuterRadius: this._radarHaloOuterRadius,
          radarHaloStrokeWidth: this._radarHaloStrokeWidth,
          isDonut: !!this._isDonut,
          drawHoleEnabled: !!this._drawHoleEnabled,
          drawSlicesUnderHole: !!this._drawSlicesUnderHole,
          drawRoundedSlicesDonut: isStockRoundedDonut,
          drawCustomPieSlices: isCustomPieSlices,
          sliceCornerRadius: this._sliceCornerRadius,
          drawRoundedSlices: !!this._drawRoundedSlices,
          padAngle: this._padAngle,
          sliceGradient: !!this._sliceGradient,
          effPieSliceSpace: pieSliceSpaceVal,
          roundedSlicesReversed: !!this._roundedSlicesReversed,
          holeColor: this._holeColor,
          holeRadius: this._holeRadius,
          pieHighlightColor: this._pieHighlightColor,
          pieMaxVisibleCount: this._pieMaxVisibleCount,
          minAngleForSlices: this._minAngleForSlices,
          transparentCircleRadius: this._transparentCircleRadius,
          transparentCircleColor: this._transparentCircleColor,
          transparentCircleAlpha: this._transparentCircleAlpha,
          centerText: this._centerText,
          drawCenterText: this._drawCenterText !== false,
          centerSubtext: this._centerSubtext,
          centerOffsetY: this._centerOffsetY,
          subtitleSize: this._subtitleSize,
          maxAngle: this._maxAngle,
          valueFontSize: this._valueFontSize,
          hasExplicitValueFontSize: !!this._hasExplicitValueFontSize,
          valueTextColor: this._valueTextColor,
          entryLabelColor: this._entryLabelColor,
          drawEntryLabels: !!this._drawEntryLabels,
          drawValues: !!this._drawValues,
          usePercentValues: !!this._usePercentValues,
          xValuePosition: this._xValuePosition,
          yValuePosition: this._yValuePosition,
          valueLineColor: this._valueLineColor,
          valueLineWidth: this._valueLineWidth,
          valueLinePart1Length: this._valueLinePart1Length,
          valueLinePart2Length: this._valueLinePart2Length,
          valueLinePart1OffsetPercentage: this._valueLinePart1OffsetPercentage,
          useValueColorForLine: !!this._useValueColorForLine,
          valueLineVariableLength: this._valueLineVariableLength !== false,
          axisPrefix: this._axisPrefix,
          axisSuffix: this._axisSuffix,
          decimals: this._decimals,
          thousandSeparator: !!this._thousandSeparator,
          ringCenterImage: this._ringCenterImage,
          ringCenterImageSize: this._ringCenterImageSize,
          dashedHighlightLine: !!this._dashedHighlightLine,
          pillMarkerEnabled: !!this._pillMarkerEnabled,
          drawMarkers: this._drawMarkers !== false,
          badgeBackgroundColor: this._badgeBackgroundColor,
          badgeTextColor: this._badgeTextColor,
          highlightDataSetIndex: this._highlightDataSetIndex || 0,
          highlightIndex: this._highlightIndex
        },
        _b4xPolar: isPolar ? {
          isDonut: !!this._isDonut || !!this._drawHoleEnabled,
          holeRadius: this._holeRadius,
          sliceCornerRadius: this._sliceCornerRadius,
          drawRoundedSlices: !!this._drawRoundedSlices,
          padAngle: this._padAngle,
          sliceSpace: this._sliceSpace,
          sliceGradient: !!this._sliceGradient,
          drawWebEnabled: !!this._drawWebEnabled,
          webColor: this._webColor,
          webAlpha: this._webAlpha,
          webLineWidth: this._webLineWidth,
          rotationAngle: resolveRotAngleWeb(this._rotationAngle, 9),
          ignoreZero: !!this._ignoreZero,
          drawEntryLabels: !!this._drawEntryLabels,
          entryLabelColor: this._entryLabelColor,
          drawValues: !!this._drawValues,
          usePercentValues: !!this._usePercentValues,
          valueAngle: this._valueAngle,
          valueFontSize: this._valueFontSize,
          valueTextColor: this._valueTextColor,
          axisPrefix: this._axisPrefix,
          axisSuffix: this._axisSuffix,
          decimals: this._decimals,
          thousandSeparator: !!this._thousandSeparator
        } : null,
        _b4xRadial: isRadial ? {
          ringWidth: this._ringWidth || 16,
          ringGap: pickDef(this._ringGap, 8),
          innerRadius: this._innerRadius || 0,
          maxValue: this._maxValue || 0,
          radialDashed: !!this._radialDashed,
          ringDashLength: pickDef(this._ringDashLength, 4),
          ringDashSpace: pickDef(this._ringDashSpace, 4),
          ringGradient: !!this._ringGradient,
          ringLineCap: pickDef(this._ringLineCap, 1),
          ringEndLabels: !!this._ringEndLabels,
          drawValues: !!this._drawValues,
          valueFontSize: this._valueFontSize,
          valueTextColor: this._valueTextColor,
          valueAngle: this._valueAngle,
          maxAngle: pickDef(this._maxAngle, 360) || 360,
          rotationAngle: resolveRotAngleWeb(this._rotationAngle, 10),
          ringCenterImage: this._ringCenterImage,
          ringCenterImageSize: pickDef(this._ringCenterImageSize, 64)
        } : null
      }
    };

    if (isPie) {
      if ((this._isDonut || this._drawHoleEnabled) && !this._drawSlicesUnderHole) {
        const rawH = pickDef(this._holeRadius, 50);
        const pct = rawH > 1 ? Math.min(95, Math.max(5, Math.round(rawH))) : Math.min(95, Math.max(5, Math.round(rawH * 100)));
        cfg.options.cutout = pct + '%';
      } else {
        cfg.options.cutout = 0;
      }
      if (!hasOutsidePie && !this._vpOffsets) {
        cfg.options.radius = (this._isDonut || this._drawHoleEnabled) ? '84%' : '90%';
      }
      const effRot = (this._keepPositionOnRotation && this._lastPieRotation !== undefined)
        ? this._lastPieRotation : resolveRotAngleWeb(this._rotationAngle, 3);
      cfg.options.rotation = effRot + 90;
      this._lastPieRotation = effRot;
      cfg.options.circumference = pickDef(this._maxAngle, 360) || 360;
    }

    this._chart = new Chart(this._ctx, cfg);

    // Apply initial visible window constraint if set via setVisibleXRange* / setVisibleYRange*
    if (isCartesian && (this._visXMax > 0 || this._visXMin > 0)) {
      const xs = this._chart.scales?.x;
      if (xs && xs.max !== undefined && xs.min !== undefined) {
        if (this._visXMax > 0 && (xs.max - xs.min) > this._visXMax) {
          this._chart.options.scales.x.min = xs.min;
          this._chart.options.scales.x.max = xs.min + this._visXMax;
          this._chart.update('none');
        }
      }
    }

    // Programmatic highlight
    if (this._highlightIndex >= 0) {
      try {
        this._chart.setActiveElements([{ datasetIndex: this._highlightDataSetIndex || 0, index: Math.round(this._highlightIndex) }]);
        this._chart.update('none');
      } catch (e) {}
    }
  };

  // ---- Custom Element (<sithaso-web-chart>) ----
  class SithasoWebChartElement extends HTMLElement {
    static get observedAttributes() {
      return ['width', 'height'];
    }
    constructor() {
      super();
      this._chart = new SithasoWebChart(this);
      this._initializedDom = false;
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (oldValue === newValue || !this._chart) return;
      if (name === 'width') this._chart.setWidth(newValue);
      else if (name === 'height') this._chart.setHeight(newValue);
    }
    connectedCallback() {
      if (!this._initializedDom) {
        this._initializedDom = true;
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = `
          <style>
            :host { display: block; width: 688px; height: 720px; max-width: 100%; box-sizing: border-box; margin: 0 auto; font-family: Arial, sans-serif; }
            .b4x-host { display: flex; flex-direction: column; width: 100%; height: 100%; box-sizing: border-box; }
            .b4x-header { display: none; align-items: center; gap: 10px; flex-shrink: 0; }
            .b4x-title-col { flex: 1; min-width: 0; display: flex; flex-direction: column; }
            .b4x-title { display: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.25; }
            .b4x-subtitle { display: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; line-height: 1.2; }
            .b4x-badge { display: none; align-items: center; justify-content: center; padding: 8px 16px; border-radius: 15px; font-size: 20px; font-weight: 700; flex-shrink: 0; line-height: 1; }
            .b4x-y-top { display: none; padding: 4px 10px; flex-shrink: 0; }
            .b4x-middle { display: flex; flex: 1; min-height: 0; align-items: stretch; }
            .b4x-y-side { display: none; align-items: center; justify-content: center; width: 30px; flex-shrink: 0; overflow: hidden; }
            .b4x-y-side-left span { transform: rotate(-90deg); white-space: nowrap; }
            .b4x-y-side-right span { transform: rotate(90deg); white-space: nowrap; }
            .b4x-wrap { position: relative; flex: 1; min-width: 0; min-height: 0; }
            .b4x-wrap canvas { width: 100% !important; height: 100% !important; display: block; }
            .b4x-x-title { display: none; text-align: center; padding: 6px 4px 4px; flex-shrink: 0; }
            .b4x-nodata { display: none; position: absolute; inset: 0; align-items: center; justify-content: center; flex-direction: column; gap: 8px; color: #64748B; font-size: 14px; pointer-events: none; }
            .b4x-loading { display: none; position: absolute; inset: 0; align-items: center; justify-content: center; background: rgba(255,255,255,0.65); color: #334155; font-size: 13px; }
          </style>
          <div class="b4x-host">
            <div class="b4x-header">
              <div class="b4x-title-col">
                <div class="b4x-title"></div>
                <div class="b4x-subtitle"></div>
              </div>
              <span class="b4x-badge"></span>
            </div>
            <div class="b4x-y-top"></div>
            <div class="b4x-middle">
              <div class="b4x-y-side b4x-y-side-left"><span></span></div>
              <div class="b4x-wrap">
                <canvas></canvas>
                <div class="b4x-nodata">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"></polyline></svg>
                  <span class="b4x-nodata-text">No data yet</span>
                </div>
                <div class="b4x-loading">Loading...</div>
              </div>
              <div class="b4x-y-side b4x-y-side-right"><span></span></div>
            </div>
            <div class="b4x-x-title"></div>
          </div>
        `;
        const host = shadow.querySelector('.b4x-host');
        const canvas = shadow.querySelector('canvas');
        this._dom = {
          host,
          headerRow: shadow.querySelector('.b4x-header'),
          titleEl: shadow.querySelector('.b4x-title'),
          subtitleEl: shadow.querySelector('.b4x-subtitle'),
          badgeEl: shadow.querySelector('.b4x-badge'),
          yTopEl: shadow.querySelector('.b4x-y-top'),
          yLeftEl: shadow.querySelector('.b4x-y-side-left'),
          yLeftText: shadow.querySelector('.b4x-y-side-left span'),
          yRightEl: shadow.querySelector('.b4x-y-side-right'),
          yRightText: shadow.querySelector('.b4x-y-side-right span'),
          xTitleEl: shadow.querySelector('.b4x-x-title'),
          canvas,
          noDataEl: shadow.querySelector('.b4x-nodata'),
          noDataText: shadow.querySelector('.b4x-nodata-text'),
          loadingEl: shadow.querySelector('.b4x-loading')
        };
        this._chart._canvas = canvas;
        this._chart._ctx = canvas.getContext('2d');

        // Long-press, double-tap, fling deceleration momentum, Cartesian drag-pan & Pie/Radar/Polar rotation
        let downTs = 0, downX = 0, downY = 0, lastPanX = 0, lastPanY = 0, lastMoveTs = 0, velX = 0, velY = 0, flingRaf = 0;
        let isPanning = false, rotDrag = false, prevRotAng = 0;
        const stopFling = () => { if (flingRaf && typeof cancelAnimationFrame === 'function') { try { cancelAnimationFrame(flingRaf); } catch (ex) {} } flingRaf = 0; };
        canvas.addEventListener('pointerdown', (e) => {
          stopFling();
          downTs = Date.now();
          lastMoveTs = downTs;
          downX = e.clientX;
          downY = e.clientY;
          lastPanX = e.clientX;
          lastPanY = e.clientY;
          velX = 0; velY = 0;
          isPanning = false;
          this._chart._suppressNextClick = false;
          this._chart._suppressValueClick = false;
          const ct = this._chart._chartType;
          if (this._chart._touchEnabled && this._chart._rotationEnabled && (ct === 3 || ct === 6 || ct === 9)) {
            rotDrag = true;
            const c = this._chart._pieRadarCenter();
            const r = canvas.getBoundingClientRect();
            prevRotAng = Math.atan2((e.clientY - r.top) - c.y, (e.clientX - r.left) - c.x) * (180 / Math.PI);
          }
        });
        canvas.addEventListener('pointermove', (e) => {
          if (rotDrag && downTs) {
            const c = this._chart._pieRadarCenter();
            const r = canvas.getBoundingClientRect();
            const ang = Math.atan2((e.clientY - r.top) - c.y, (e.clientX - r.left) - c.x) * (180 / Math.PI);
            let delta = ang - prevRotAng;
            if (delta > 180) delta -= 360;
            if (delta < -180) delta += 360;
            if (Math.abs(delta) > 2) {
              prevRotAng = ang;
              const ct = this._chart._chartType;
              const cur = resolveRotAngleWeb(this._chart._rotationAngle, ct);
              this._chart._rotationAngle = cur + delta;
              this._chart._lastPieRotation = this._chart._rotationAngle;
              if (this._chart._chart && this._chart._chart.options) {
                if (ct === 3) this._chart._chart.options.rotation = this._chart._rotationAngle + 90;
                else if (ct === 6 && this._chart._chart.options.scales?.r) this._chart._chart.options.scales.r.startAngle = this._chart._rotationAngle - 270;
                else if (this._chart._chart.options._b4xPolar) this._chart._chart.options._b4xPolar.rotationAngle = this._chart._rotationAngle;
                this._chart._chart.update('none');
              }
            }
          } else if (downTs) {
            const b = this._chart, ch = b._chart, ct = b._chartType || 0;
            if (b._touchEnabled && b._dragEnabled && b._scrollEnabled && ch && ch.pan && ct !== 3 && ct !== 6 && ct !== 9 && ct !== 10) {
              const zoomPan = ch.options?.plugins?.zoom?.pan;
              const thresh = b._dragDecelerationEnabled ? Math.max(1, Math.round((1 - (b._dragDecelerationFriction || 0.9)) * 40)) : 8;
              if (!isPanning && Math.hypot(e.clientX - downX, e.clientY - downY) >= thresh) {
                isPanning = true;
                if (zoomPan && zoomPan.onPanStart) zoomPan.onPanStart({ chart: ch });
              }
              if (isPanning) {
                const now = Date.now();
                const dtStep = Math.max(1, now - lastMoveTs);
                const stepX = b._dragXEnabled ? (e.clientX - lastPanX) : 0;
                const stepY = b._dragYEnabled ? (e.clientY - lastPanY) : 0;
                velX = (stepX / dtStep) * 16;
                velY = (stepY / dtStep) * 16;
                lastPanX = e.clientX; lastPanY = e.clientY; lastMoveTs = now;
                if (stepX !== 0 || stepY !== 0) ch.pan({ x: stepX, y: stepY }, undefined, 'none');
              }
            } else if (b._touchEnabled && b._highlightPerDrag && ch && !b._dragEnabled && ct !== 3 && ct !== 6 && ct !== 9 && ct !== 10) {
              const els = ch.getElementsAtEventForMode(e, 'nearest', { intersect: false }, false);
              if (els && els.length > 0) {
                ch.setActiveElements(els);
                ch.update('none');
              }
            }
          }
        });
        canvas.addEventListener('pointerup', (e) => {
          const dt = Math.max(1, Date.now() - downTs);
          const dx = e.clientX - downX, dy = e.clientY - downY;
          const dist = Math.hypot(dx, dy);
          if (isPanning && this._chart._chart) {
            const b = this._chart, ch = b._chart;
            if (b._dragDecelerationEnabled && typeof requestAnimationFrame === 'function' && (Math.hypot(velX, velY) > 1.2) && (Date.now() - lastMoveTs) < 80) {
              const friction = Math.min(0.98, Math.max(0.5, Number(b._dragDecelerationFriction) || 0.9));
              let vx = velX, vy = velY;
              const glide = () => {
                vx *= friction; vy *= friction;
                if (Math.hypot(vx, vy) < 0.4 || !ch.pan) {
                  flingRaf = 0;
                  ch.options?.plugins?.zoom?.pan?.onPanComplete?.({ chart: ch });
                  return;
                }
                ch.pan({ x: vx, y: vy }, undefined, 'none');
                flingRaf = requestAnimationFrame(glide);
              };
              flingRaf = requestAnimationFrame(glide);
            } else {
              ch.options?.plugins?.zoom?.pan?.onPanComplete?.({ chart: ch });
            }
            isPanning = false;
          }
          if (this._chart._touchEnabled && downTs && dt >= 500 && dist < 12) {
            this._chart._suppressNextClick = true;
            this._chart._suppressValueClick = true;
            const r = canvas.getBoundingClientRect();
            this._chart._emit('chartlongclicked', { x: e.clientX - r.left, y: e.clientY - r.top });
          } else if (downTs && dist >= 12) {
            this._chart._suppressNextClick = true;
            this._chart._suppressValueClick = true;
            if (this._chart._touchEnabled && dt < 350 && dist > 40) {
              this._chart._emit('chartflung', { velocityX: (dx / dt) * 1000, velocityY: (dy / dt) * 1000 });
            }
          }
          downTs = 0; rotDrag = false;
        });
        canvas.addEventListener('click', (e) => {
          if (!this._chart._touchEnabled) return;
          if (this._chart._suppressNextClick) {
            this._chart._suppressNextClick = false;
            this._chart._suppressValueClick = true;
            return;
          }
          this._chart._suppressValueClick = false;
          const r = canvas.getBoundingClientRect();
          this._chart._emit('chartclicked', { x: e.clientX - r.left, y: e.clientY - r.top });
        });
        canvas.addEventListener('dblclick', (e) => {
          if (!this._chart._touchEnabled) return;
          const r = canvas.getBoundingClientRect();
          this._chart._emit('chartdoubletapped', { x: e.clientX - r.left, y: e.clientY - r.top });
          if (this._chart._doubleTapZoom && this._chart._allowZoom && this._chart._chart && this._chart._chart.zoom) {
            this._chart._chart.zoom(1.4);
          }
        });
      }
      this._chart.render();
    }
  }

  // Attach constants, PascalCase/camelCase method aliases, and properties
  Object.keys(CONSTANTS).forEach(k => {
    const val = CONSTANTS[k];
    SithasoWebChart[k] = val;
    SithasoWebChart.prototype[k] = val;
    SithasoWebChartElement.prototype[k] = val;
    Object.defineProperty(SithasoWebChartElement.prototype, k, { get() { return val; }, configurable: true, enumerable: true });
  });

  const chartProto = SithasoWebChart.prototype;
  Object.getOwnPropertyNames(chartProto).forEach(k => {
    if (k === 'constructor' || k.startsWith('_')) return;
    if (typeof chartProto[k] === 'function') {
      const pascal = k.charAt(0).toUpperCase() + k.slice(1);
      if (!chartProto[pascal]) chartProto[pascal] = chartProto[k];
      const camel = k.charAt(0).toLowerCase() + k.slice(1);
      if (!chartProto[camel]) chartProto[camel] = chartProto[k];
    }
  });

  Object.getOwnPropertyNames(chartProto).forEach(k => {
    if (k === 'constructor' || k.startsWith('_')) return;
    if (typeof chartProto[k] === 'function' && !SithasoWebChartElement.prototype[k]) {
      SithasoWebChartElement.prototype[k] = function () { return this._chart[k].apply(this._chart, arguments); };
    }
  });

  ALL_B4A_PROPERTIES.concat(['Width', 'Height']).forEach(pascal => {
    const camel = pascal.charAt(0).toLowerCase() + pascal.slice(1);
    [camel, pascal].forEach(key => {
      Object.defineProperty(SithasoWebChartElement.prototype, key, {
        get() { return this._chart ? this._chart[key] : undefined; },
        set(val) { if (this._chart) this._chart[key] = val; },
        configurable: true,
        enumerable: true
      });
    });
  });

  customElements.define('sithaso-web-chart', SithasoWebChartElement);
  global.SithasoWebChart = SithasoWebChart;
  global.SithasoWebChartElement = SithasoWebChartElement;
  global.LoadBitmap = function (dir, file) { return file ? (dir ? dir + '/' + file : file) : null; };
  global.File = global.File || {};
  global.File.DirAssets = 'assets';
})(window);
