(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 31, padded: "031", source: "frmExample031.bas", title: "No grid", note: "DrawGrid = False removes the background grid lines." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("No grid");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setGridVisible(false);
  chart.setAllowZoom(false);
  // 
  const DS0 = chart.AddDataSet("Trend", 0);
  chart.addValues(DS0, [8, 16, 11, 24, 19]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
