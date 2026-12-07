(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 122, padded: "122", source: "frmExample122.bas", title: "Slice leaders", note: "Values sit at each slice center while entry names ride outside on leader lines: X outside plus Y inside, engine polyline demo style. Wide offsets shrink the pie so labels fit. Values refresh every 5s to show the auto placement live." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Slice leaders");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setDrawHoleEnabled(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setEntryLabelColor(0xFF334155);
  chart.setXValuePosition(chart.VALUE_POS_OUTSIDE);
  chart.setValueLineColor(0xFF64748B);
  chart.setValueLinePart1Length(0.2);
  chart.setValueFontSize(11);
  chart.setExtraOffsets(32, 8, 32, 8);
  // 
  const SliceDS = chart.addDataSet("Share", 0);
  chart.addValues(SliceDS, [52, 24, 14, 10]);
  chart.addLabels(["Chrome", "Safari", "Firefox", "Other"]);
  chart.endUpdate();

  let sliceTick = 0;
  const timer = setInterval(() => {
    sliceTick += 1;
    const rnd = (min, max) => Math.floor(Math.random() * (max - min)) + min;
    const vals = (sliceTick % 3 === 0)
      ? [rnd(40, 65), rnd(15, 30), rnd(4, 9), rnd(4, 9)]
      : [rnd(15, 55), rnd(8, 30), rnd(5, 22), rnd(5, 18)];
    chart.clearValues();
    chart.addValues(SliceDS, vals);
  }, 5000);
  return () => clearInterval(timer);
    }
  };
})(window);
