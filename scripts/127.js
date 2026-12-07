(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 127, padded: "127", source: "frmExample127.bas", title: "Radar web", note: "Independent inner web rings via WebLineWidthInner and WebColorInner, softer fill via WebAlpha, fewer rings via SkipWebLineCount." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radar web");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADAR);
  chart.setShowValues(false);
  chart.setDrawFilledEnabled(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setWebLineWidthInner(3);
  chart.setWebColorInner(0xFF2DD4BF);
  chart.setWebAlpha(120);
  chart.setSkipWebLineCount(1);
  // 
  const DS0 = chart.AddDataSet("Product A", 0);
  chart.addValues(DS0, [80, 65, 72, 90, 68]);
  const DS1 = chart.AddDataSet("Product B", 0);
  chart.addValues(DS1, [62, 88, 55, 72, 86]);
  chart.addLabels(["Speed", "Quality", "Price", "Support", "Range"]);
  chart.endUpdate();
    }
  };
})(window);
