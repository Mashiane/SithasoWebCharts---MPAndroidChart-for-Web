(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 15, padded: "015", source: "frmExample015.bas", title: "Grouped columns", note: "Multi-series columns group side-by-side automatically when Stacked = False." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Grouped columns");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("2024", 0);
  chart.addValues(DS0, [14, 22, 18, 29]);
  const DS1 = chart.AddDataSet("2025", 0);
  chart.addValues(DS1, [19, 26, 24, 35]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
