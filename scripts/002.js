(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 2, padded: "002", source: "frmExample002.bas", title: "Area", note: "Area is a line with DrawFilledEnabled = True. It is not a separate chart type." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Area");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  // 
  chart.setDrawFilledEnabled(true);
  chart.setFillAlpha(65);
  // 
  const DataSetIndex = chart.AddDataSet("Signups", 0);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.addValues(DataSetIndex, [8, 12, 11, 18, 22, 27]);
  chart.endUpdate();
    }
  };
})(window);
