(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 28, padded: "028", source: "frmExample028.bas", title: "Limit lines", note: "AddLimitLine draws threshold and target lines with optional dash styles." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Limit lines");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.addLimitLine("Target", 25, 0xFFFF0000, 2, true);
  chart.addLimitLine("Warning", 15, 0xFFFF8C00, 1.5, false);
  // 
  const DS0 = chart.AddDataSet("Actual", 0);
  chart.addValues(DS0, [18, 26, 22, 34, 29]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
