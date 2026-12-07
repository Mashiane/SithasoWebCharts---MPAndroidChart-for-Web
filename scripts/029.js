(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 29, padded: "029", source: "frmExample029.bas", title: "Straight line", note: "LineMode = MODE_LINEAR together with DrawCirclesEnabled = False." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Straight line");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setDrawCirclesEnabled(false);
  // 
  const DS0 = chart.AddDataSet("Trend", 0);
  chart.addValues(DS0, [8, 16, 11, 24, 19]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
