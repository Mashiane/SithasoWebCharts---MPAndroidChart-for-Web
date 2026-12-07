(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 25, padded: "025", source: "frmExample025.bas", title: "Data values", note: "DrawValues = True prints the number beside each point." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Data values");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("Orders", 0);
  chart.addValues(DS0, [14, 26, 19, 32]);
  chart.addLabels(["A", "B", "C", "D"]);
  chart.endUpdate();
    }
  };
})(window);
