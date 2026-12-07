(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 1, padded: "001", source: "frmExample001.bas", title: "Line", note: "Recreated with DataSet methodology: AddDataSet + AddValues + AddLabels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Line");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  // 
  const DataSetIndex = chart.AddDataSet("Visitors", 0);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.addValues(DataSetIndex, [12, 19, 15, 28, 24, 35]);
  chart.endUpdate();
    }
  };
})(window);
