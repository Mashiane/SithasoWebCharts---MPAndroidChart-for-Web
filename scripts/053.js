(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 53, padded: "053", source: "frmExample053.bas", title: "Animate XY columns", note: "AnimateXY on column charts grows bars horizontally and vertically at the same time." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Animate XY columns");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAnimateXYEnabled(true);
  chart.setAnimationDuration(1200);
  // 
  const DS0 = chart.AddDataSet("Quarterly Revenue", 0xFF6750A4);
  chart.addValues(DS0, [35, 60, 48, 82]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
