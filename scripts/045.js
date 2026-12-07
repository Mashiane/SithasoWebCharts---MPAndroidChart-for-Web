(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 45, padded: "045", source: "frmExample045.bas", title: "Rotated labels", note: "XLabelAngle = -90 rotates category labels 90 degrees vertical so they never overlap." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Rotated labels");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Month");
  chart.setYAxisTitle("Traffic (k)");
  chart.setXLabelAngle(-90);
  // 
  const DS0 = chart.AddDataSet("Monthly Traffic", 0);
  chart.addValues(DS0, [120, 145, 180, 210, 260, 310, 290, 340, 390, 420, 460, 510]);
  chart.addLabels(["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]);
  chart.endUpdate();
    }
  };
})(window);
