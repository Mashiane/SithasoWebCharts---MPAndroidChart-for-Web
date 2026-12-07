(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 27, padded: "027", source: "frmExample027.bas", title: "Axis limits", note: "AxisMinimum and AxisMaximum pin the scale instead of auto fitting." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Axis limits");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(50);
  chart.setAxisSuffix("k");
  // 
  const DS0 = chart.AddDataSet("Requests", 0);
  chart.addValues(DS0, [12, 25, 18, 42, 35]);
  chart.addLabels(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  chart.endUpdate();
    }
  };
})(window);
