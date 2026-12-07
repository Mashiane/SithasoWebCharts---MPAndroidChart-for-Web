(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 22, padded: "022", source: "frmExample022.bas", title: "Multiple series", note: "Two series on one chart. Colors come from Palette in order." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Multiple series");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("2024", 0);
  chart.addValues(DS0, [12, 18, 16, 25]);
  const DS1 = chart.AddDataSet("2025", 0);
  chart.addValues(DS1, [16, 22, 20, 31]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr"]);
  chart.endUpdate();
    }
  };
})(window);
