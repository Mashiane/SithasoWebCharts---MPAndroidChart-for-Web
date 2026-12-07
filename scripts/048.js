(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 48, padded: "048", source: "frmExample048.bas", title: "Multi-line straight", note: "Multi-series line chart with LineMode = MODE_LINEAR (straight segments, not spline)." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Multi-line straight");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Month");
  chart.setYAxisTitle("Units Sold");
  chart.setLineWidth(2.5);
  // 
  const DS0 = chart.AddDataSet("Product A", 0xFF2196F3);
  chart.addValues(DS0, [28, 42, 35, 50, 58, 65]);
  const DS1 = chart.AddDataSet("Product B", 0xFF4CAF50);
  chart.addValues(DS1, [18, 26, 42, 38, 48, 52]);
  const DS2 = chart.AddDataSet("Product C", 0xFFFF9800);
  chart.addValues(DS2, [35, 30, 22, 32, 36, 44]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.endUpdate();
    }
  };
})(window);
