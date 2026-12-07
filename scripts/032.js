(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 32, padded: "032", source: "frmExample032.bas", title: "Pan and zoom off", note: "AllowZoom and DragEnabled turn the touch gestures off." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pan and zoom off");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAllowZoom(false);
  chart.setDragEnabled(false);
  // 
  const DS0 = chart.AddDataSet("Trend", 0);
  chart.addValues(DS0, [8, 16, 11, 24, 19]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
