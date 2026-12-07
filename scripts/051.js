(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 51, padded: "051", source: "frmExample051.bas", title: "Empty state", note: "Empty data is fine. NoDataText explains why nothing is drawn." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Empty state");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setNoDataText("No matching records");
  // 
  // An empty dataset still marks data as set, so the renderer runs
  // and shows NoDataText — same as SetData with empty lists.
  chart.addDataSet("", 0);
  chart.endUpdate();
    }
  };
})(window);
