(function (global) {
  'use strict';

  var manifest = Array.isArray(global.SITHASO_EXAMPLES) ? global.SITHASO_EXAMPLES : [];
  var total = manifest.length || 133;

  var landingView = document.getElementById('landingView');
  var galleryView = document.getElementById('galleryView');
  var viewerView = document.getElementById('viewerView');
  var gettingStartedCodeEl = document.getElementById('gettingStartedCode');
  var copyStarterEl = document.getElementById('copyStarter');
  var starterChart = document.getElementById('starterChart');

  var listEl = document.getElementById('list');
  var searchEl = document.getElementById('search');
  var countEl = document.getElementById('countLabel');
  var totalBadgeEl = document.getElementById('totalBadge');
  var filterGroupEl = document.getElementById('filterGroup');

  var chart = document.getElementById('chart');
  var titleEl = document.getElementById('title');
  var indexEl = document.getElementById('index');
  var noteEl = document.getElementById('note');
  var pickerEl = document.getElementById('picker');
  var controlsEl = document.getElementById('controls');
  var prevEl = document.getElementById('prev');
  var nextEl = document.getElementById('next');
  var downloadEl = document.getElementById('download');
  var codeBlockEl = document.getElementById('codeBlock');
  var codeSourceEl = document.getElementById('codeSource');
  var copyCodeEl = document.getElementById('copyCode');

  var STARTER_SNIPPET = [
    '<!-- 1. Include Chart.js, plugins, and SithasoWebCharts -->',
    '<script src="scripts/chart.umd.js"></script>',
    '<script src="scripts/chartjs-plugin-zoom.min.js"></script>',
    '<script src="scripts/chartjs-plugin-annotation.min.js"></script>',
    '<script src="scripts/chartjs-plugin-datalabels.min.js"></script>',
    '<script src="scripts/sithasowebchart.min.js"></script>',
    '',
    '<!-- 2. Define the chart component -->',
    '<sithaso-web-chart id="myChart" width="688" height="420"></sithaso-web-chart>',
    '',
    '<!-- 3. Configure and render a simple chart -->',
    '<script>',
    '  const chart = document.getElementById(\'myChart\');',
    '  chart.beginUpdate();',
    '  chart.setChartTitle(\'Monthly Visitors\');',
    '  chart.setShowTitle(true);',
    '  chart.setXAxisPosition(chart.XAXIS_BOTTOM);',
    '  chart.setXAxisTitle(\'Month\');',
    '  chart.setYAxisTitle(\'Visitors\');',
    '  chart.setAxisMinimum(0);',
    '  const ds = chart.addDataSet(\'Visitors\', 0);',
    '  chart.addLabels([\'Jan\', \'Feb\', \'Mar\', \'Apr\', \'May\', \'Jun\']);',
    '  chart.addValues(ds, [12, 19, 15, 28, 24, 35]);',
    '  chart.endUpdate();',
    '</script>'
  ].join('\n');

  var activeFilter = 'all';
  var activeTeardown = null;
  var currentIndex = 0;
  var currentCode = '';
  var loadSeq = 0;

  if (totalBadgeEl) {
    totalBadgeEl.textContent = manifest.length + ' examples';
  }

  function isChallenge(item) {
    return typeof item.source === 'string' && item.source.indexOf('frmChallenge') === 0;
  }

  function renderGallery() {
    if (!listEl) return;
    var query = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
    listEl.innerHTML = '';

    var filtered = [];
    for (var i = 0; i < manifest.length; i++) {
      var item = manifest[i];
      var challenge = isChallenge(item);
      if (activeFilter === 'examples' && challenge) continue;
      if (activeFilter === 'challenges' && !challenge) continue;
      if (query) {
        var haystack = [
          String(item.index),
          item.padded || '',
          item.source || '',
          item.title || '',
          item.note || ''
        ].join(' ').toLowerCase();
        if (haystack.indexOf(query) === -1) continue;
      }
      filtered.push(item);
    }

    if (countEl) {
      countEl.textContent = 'Showing ' + filtered.length + ' of ' + manifest.length;
    }

    var frag = document.createDocumentFragment();
    for (var j = 0; j < filtered.length; j++) {
      var entry = filtered[j];
      var challengeItem = isChallenge(entry);

      var card = document.createElement('a');
      card.href = '#/' + entry.index;
      card.className = 'card bg-base-100 shadow-sm border border-base-300 hover:border-primary hover:shadow transition-all';
      card.setAttribute('data-index', String(entry.index));

      var body = document.createElement('div');
      body.className = 'card-body p-4 gap-1.5';

      var top = document.createElement('div');
      top.className = 'flex items-center justify-between gap-2';

      var numBadge = document.createElement('span');
      numBadge.className = challengeItem ? 'badge badge-secondary badge-sm font-mono' : 'badge badge-ghost badge-sm font-mono';
      numBadge.textContent = '#' + entry.index;

      var sourceTag = document.createElement('span');
      sourceTag.className = 'text-xs font-mono opacity-60 truncate';
      sourceTag.textContent = entry.source || ('scripts/' + entry.padded + '.js');

      top.appendChild(numBadge);
      top.appendChild(sourceTag);

      var title = document.createElement('h2');
      title.className = 'font-semibold text-sm leading-snug';
      title.textContent = entry.index + '. ' + entry.title;

      var note = document.createElement('p');
      note.className = 'text-xs opacity-70 line-clamp-2';
      note.textContent = entry.note || '';

      body.appendChild(top);
      body.appendChild(title);
      if (entry.note) {
        body.appendChild(note);
      }
      card.appendChild(body);
      frag.appendChild(card);
    }

    listEl.appendChild(frag);
    global.__b4xGalleryReady = true;
    global.__b4xGalleryCount = manifest.length;
  }

  function populatePicker() {
    if (!pickerEl || manifest.length === 0) return;
    pickerEl.innerHTML = '';
    for (var i = 0; i < manifest.length; i++) {
      var item = manifest[i];
      var opt = document.createElement('option');
      opt.value = String(item.index);
      opt.textContent = item.padded + ' \u2014 ' + item.title;
      pickerEl.appendChild(opt);
    }
    pickerEl.addEventListener('change', function () {
      if (pickerEl.value) {
        global.location.hash = '#/' + pickerEl.value;
      }
    });
  }

  function formatJsCode(buildFn) {
    if (typeof buildFn !== 'function') return '';
    var src = buildFn.toString().replace(/\r\n/g, '\n').replace(/^function\s*\(/, 'function buildChart(');
    var lines = src.split('\n');
    if (lines.length > 1) {
      lines[lines.length - 1] = lines[lines.length - 1].replace(/^\s+/, '');
    }
    return lines.join('\n');
  }

  function splitHighlightedLines(highlightedHtml) {
    var rawLines = highlightedHtml.split('\n');
    var openTags = [];
    return rawLines.map(function (line) {
      var prefix = openTags.join('');
      var tagRe = /<\/?span\b[^>]*>/g;
      var m;
      while ((m = tagRe.exec(line)) !== null) {
        if (m[0].indexOf('</') === 0) {
          openTags.pop();
        } else {
          openTags.push(m[0]);
        }
      }
      var suffix = '';
      for (var t = openTags.length - 1; t >= 0; t--) {
        suffix += '</span>';
      }
      return prefix + line + suffix;
    });
  }

  function renderHighlightedCode(targetEl, codeText, lang) {
    if (!targetEl) return;
    targetEl.innerHTML = '';
    if (!codeText) return;

    var prismLang = global.Prism && global.Prism.languages && global.Prism.languages[lang];
    var lines = prismLang
      ? splitHighlightedLines(global.Prism.highlight(codeText, prismLang, lang))
      : codeText.split('\n');

    var frag = document.createDocumentFragment();
    for (var i = 0; i < lines.length; i++) {
      var pre = document.createElement('pre');
      pre.setAttribute('data-prefix', String(i + 1));
      var codeEl = document.createElement('code');
      if (prismLang) {
        pre.className = 'language-' + lang;
        codeEl.className = 'language-' + lang;
        codeEl.innerHTML = lines[i] || ' ';
      } else {
        codeEl.textContent = lines[i] || ' ';
      }
      pre.appendChild(codeEl);
      frag.appendChild(pre);
    }
    targetEl.appendChild(frag);
  }

  function renderCodeBlock(codeText, scriptLabel) {
    currentCode = codeText || '';
    if (codeSourceEl) {
      codeSourceEl.textContent = scriptLabel ? (scriptLabel + ' \u2014 JavaScript') : 'JavaScript';
    }
    renderHighlightedCode(codeBlockEl, currentCode, 'javascript');
  }

  function cleanupActiveChart() {
    if (typeof activeTeardown === 'function') {
      try {
        activeTeardown();
      } catch (_) {}
      activeTeardown = null;
    }
    var prevScript = document.getElementById('b4x-example-script');
    if (prevScript && prevScript.parentNode) {
      prevScript.parentNode.removeChild(prevScript);
    }
    if (controlsEl) {
      controlsEl.innerHTML = '';
      controlsEl.classList.add('hidden');
    }
    renderCodeBlock('', '');
    if (chart) {
      try {
        chart.resetProperties();
        chart.clearData();
      } catch (_) {}
    }
  }

  function setActiveView(viewName) {
    if (landingView) landingView.classList.toggle('hidden', viewName !== 'landing');
    if (galleryView) galleryView.classList.toggle('hidden', viewName !== 'gallery');
    if (viewerView) viewerView.classList.toggle('hidden', viewName !== 'viewer');
  }

  function showLanding() {
    loadSeq++;
    cleanupActiveChart();
    currentIndex = 0;
    global.__b4xReady = false;
    global.__b4xIndex = 0;
    document.title = 'SithasoWebCharts';
    setActiveView('landing');
    global.__b4xLandingReady = true;
  }

  function showGallery() {
    loadSeq++;
    cleanupActiveChart();
    currentIndex = 0;
    global.__b4xReady = false;
    global.__b4xIndex = 0;
    document.title = 'SithasoWebCharts — Examples';
    setActiveView('gallery');
  }

  function loadExample(n) {
    var idx = Math.max(1, Math.min(total, n));
    var entry = manifest[idx - 1];
    if (!entry) {
      showGallery();
      return;
    }

    var seq = ++loadSeq;
    cleanupActiveChart();
    currentIndex = idx;
    global.__b4xReady = false;
    global.__b4xIndex = idx;
    global.__b4xPage = null;

    setActiveView('viewer');

    document.title = idx + '. ' + entry.title + ' \u2014 SithasoWebCharts';
    if (indexEl) indexEl.textContent = 'Example ' + idx + '/' + total;
    if (titleEl) titleEl.textContent = entry.title || '';
    if (noteEl) noteEl.textContent = entry.note || '';
    if (pickerEl) pickerEl.value = String(idx);

    var script = document.createElement('script');
    script.id = 'b4x-example-script';
    script.src = 'scripts/' + entry.padded + '.js';
    script.onload = function () {
      if (seq !== loadSeq) return;
      var pageDef = global.__b4xPage;
      if (!pageDef || typeof pageDef.build !== 'function') {
        if (noteEl) noteEl.textContent = 'Example ' + idx + ' failed to load.';
        global.__b4xReady = true;
        return;
      }
      try {
        renderCodeBlock(formatJsCode(pageDef.build), 'scripts/' + entry.padded + '.js');
        activeTeardown = pageDef.build(chart, controlsEl) || null;
      } catch (err) {
        if (noteEl) noteEl.textContent = 'Example ' + idx + ' failed to load: ' + err.message;
        console.error(err);
      }
      if (controlsEl && controlsEl.children.length > 0) {
        controlsEl.classList.remove('hidden');
      }
      if (typeof global.requestAnimationFrame === 'function') {
        global.requestAnimationFrame(function () {
          if (seq === loadSeq) global.__b4xReady = true;
        });
      } else {
        global.__b4xReady = true;
      }
    };
    script.onerror = function () {
      if (seq !== loadSeq) return;
      if (noteEl) noteEl.textContent = 'Example ' + idx + ' script failed to load.';
      global.__b4xReady = true;
    };
    document.head.appendChild(script);
  }

  function routeFromHash() {
    var h = (global.location.hash || '').trim();
    var m = h.match(/^#\/(\d+)$/);
    if (m) {
      loadExample(parseInt(m[1], 10));
    } else if (h === '#/examples') {
      showGallery();
    } else {
      showLanding();
    }
  }

  function wireCopyButton(btnEl, getText) {
    if (!btnEl) return;
    btnEl.addEventListener('click', function () {
      var txt = getText();
      if (!txt || !navigator.clipboard) return;
      navigator.clipboard.writeText(txt).then(function () {
        var orig = btnEl.textContent;
        btnEl.textContent = 'Copied';
        setTimeout(function () { btnEl.textContent = orig; }, 1200);
      }).catch(function () {});
    });
  }

  if (searchEl) {
    searchEl.addEventListener('input', renderGallery);
  }

  if (filterGroupEl) {
    var buttons = filterGroupEl.querySelectorAll('button[data-filter]');
    for (var k = 0; k < buttons.length; k++) {
      buttons[k].addEventListener('click', function (ev) {
        var btn = ev.currentTarget;
        activeFilter = btn.getAttribute('data-filter') || 'all';
        for (var m = 0; m < buttons.length; m++) {
          buttons[m].classList.toggle('btn-active', buttons[m] === btn);
        }
        renderGallery();
      });
    }
  }

  if (prevEl) {
    prevEl.addEventListener('click', function () {
      var prevIdx = currentIndex > 1 ? currentIndex - 1 : total;
      global.location.hash = '#/' + prevIdx;
    });
  }

  if (nextEl) {
    nextEl.addEventListener('click', function () {
      var nextIdx = currentIndex > 0 && currentIndex < total ? currentIndex + 1 : 1;
      global.location.hash = '#/' + nextIdx;
    });
  }

  if (downloadEl && chart) {
    downloadEl.addEventListener('click', function () {
      var dataUrl = chart.getBitmap();
      if (!dataUrl) return;
      var entry = manifest[currentIndex - 1];
      var a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'sithaso-chart-' + (entry ? entry.padded : 'chart') + '.png';
      a.click();
    });
  }

  wireCopyButton(copyStarterEl, function () { return STARTER_SNIPPET; });
  wireCopyButton(copyCodeEl, function () { return currentCode; });

  global.addEventListener('beforeunload', cleanupActiveChart);
  global.addEventListener('hashchange', routeFromHash);

  function renderStarterChart() {
    if (!starterChart) return;
    starterChart.beginUpdate();
    starterChart.setChartTitle('Monthly Visitors');
    starterChart.setShowTitle(true);
    starterChart.setXAxisPosition(starterChart.XAXIS_BOTTOM);
    starterChart.setXAxisTitle('Month');
    starterChart.setYAxisTitle('Visitors');
    starterChart.setAxisMinimum(0);
    var ds = starterChart.addDataSet('Visitors', 0);
    starterChart.addLabels(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']);
    starterChart.addValues(ds, [12, 19, 15, 28, 24, 35]);
    starterChart.endUpdate();
  }

  renderHighlightedCode(gettingStartedCodeEl, STARTER_SNIPPET, 'markup');
  renderStarterChart();
  renderGallery();
  populatePicker();
  routeFromHash();
})(window);
