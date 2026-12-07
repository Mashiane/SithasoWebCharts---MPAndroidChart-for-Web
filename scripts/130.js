(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 130, padded: "130", source: "frmChallenge03.bas", title: "Challenge 1.3: Chart Type Picker", note: "Chapter 1 Challenge 3: Pick a chart type from the spinner to swap the inner chart." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  const DS0 = chart.AddDataSet("Revenue", 0);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
  chart.addValues(DS0, [120, 180, 150, 220]);
  chart.endUpdate();

  const applyType = (tv) => {
    chart.beginUpdate();
    chart.resetProperties();
    chart.clearData();
    chart.setChartType(tv);
    chart.setXAxisPosition(chart.XAXIS_BOTTOM);
    chart.setShowValues(false);
    chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
    if (tv === chart.CHART_PIE) {
      chart.setDrawHoleEnabled(false);
      const ds = chart.addDataSet("Revenue", 0);
      chart.addValues(ds, [120, 180, 150, 220]);
    } else if (tv === chart.CHART_SCATTER) {
      const ds = chart.addDataSet("Revenue", 0);
      chart.addDataSetEntry(ds, 0, 120);
      chart.addDataSetEntry(ds, 1, 180);
      chart.addDataSetEntry(ds, 2, 150);
      chart.addDataSetEntry(ds, 3, 220);
    } else if (tv === chart.CHART_BUBBLE) {
      const ds = chart.addDataSet("Revenue", 0);
      chart.addDataSetBubble(ds, 0, 120, 10);
      chart.addDataSetBubble(ds, 1, 180, 18);
      chart.addDataSetBubble(ds, 2, 150, 14);
      chart.addDataSetBubble(ds, 3, 220, 24);
    } else if (tv === chart.CHART_RADAR) {
      chart.setAxisMinimum(0);
      const ds = chart.addDataSet("Revenue", 0);
      chart.addValues(ds, [120, 180, 150, 220]);
    } else if (tv === chart.CHART_COMBO) {
      const barDs = chart.addBarDataSet("Revenue", 0);
      chart.addValues(barDs, [120, 180, 150, 220]);
      const lineDs = chart.addLineDataSet("Trend", 0xFFF59E0B);
      chart.addValues(lineDs, [100, 160, 140, 200]);
    } else if (tv === chart.CHART_CANDLE) {
      const ds = chart.addCandleDataSet("Revenue", 0);
      chart.addDataSetCandle(ds, 125, 105, 110, 120);
      chart.addDataSetCandle(ds, 190, 140, 150, 180);
      chart.addDataSetCandle(ds, 165, 135, 160, 150);
      chart.addDataSetCandle(ds, 230, 175, 185, 220);
    } else if (tv === chart.CHART_RADIAL) {
      const q1 = chart.addDataSet("Q1", 0); chart.addValues(q1, [55]);
      const q2 = chart.addDataSet("Q2", 0); chart.addValues(q2, [82]);
      const q3 = chart.addDataSet("Q3", 0); chart.addValues(q3, [68]);
      const q4 = chart.addDataSet("Q4", 0); chart.addValues(q4, [95]);
    } else {
      const ds = chart.addDataSet("Revenue", 0);
      chart.addValues(ds, [120, 180, 150, 220]);
    }
    chart.endUpdate();
  };

  if (controls) {
    const types = [
      ['Line', chart.CHART_LINE], ['Column', chart.CHART_COLUMN], ['Bar', chart.CHART_BAR],
      ['Pie', chart.CHART_PIE], ['Scatter', chart.CHART_SCATTER], ['Bubble', chart.CHART_BUBBLE],
      ['Radar', chart.CHART_RADAR], ['Combo', chart.CHART_COMBO], ['Candle', chart.CHART_CANDLE],
      ['Polar Area', chart.CHART_POLAR_AREA], ['Radial', chart.CHART_RADIAL]
    ];
    const sel = document.createElement('select');
    sel.className = 'select select-bordered select-xs';
    types.forEach(([label, val], idx) => {
      const opt = document.createElement('option');
      opt.value = String(val);
      opt.textContent = label;
      if (idx === 0) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.onchange = () => { applyType(Number(sel.value)); };
    controls.appendChild(sel);
  }
    }
  };
})(window);
