(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 38, padded: "038", source: "frmExample038.bas", title: "Positive negative column", note: "Gains and losses plotted above and below zero with per-entry color customization." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Positive negative column");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Quarterly Return");
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Quarterly Return", 0);
  chart.addValues(DS0, [12.5, -8.3, 15.0, -4.2, 22.1, -11.0]);
  chart.setDataSetColors(DS0, [0xFF2E7D32, 0xFFC62828, 0xFF2E7D32, 0xFFC62828, 0xFF2E7D32, 0xFFC62828]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"]);
  chart.endUpdate();
    }
  };
})(window);
