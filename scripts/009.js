(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 9, padded: "009", source: "frmExample009.bas", title: "Radar", note: "Two series, so the legend appears automatically." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radar");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADAR);
  chart.setShowValues(false);
  chart.setDrawFilledEnabled(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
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
