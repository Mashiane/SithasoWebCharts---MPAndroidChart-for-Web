(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 123, padded: "123", source: "frmExample123.bas", title: "Bar borders", note: "BarBorderWidth and BarBorderColor outline every bar." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Bar borders");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setBarBorderWidth(2);
  chart.setBarBorderColor(0xFF0F172A);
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
