(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 39, padded: "039", source: "frmExample039.bas", title: "Negative horizontal bar", note: "Horizontal bars with surplus and deficit entries centered around the zero line." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Negative horizontal bar");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Trade Delta", 0);
  chart.addValues(DS0, [45, -28, 62, -15, 33]);
  chart.setDataSetColors(DS0, [0xFF008577, 0xFFC62828, 0xFF008577, 0xFFC62828, 0xFF008577]);
  chart.addLabels(["Energy", "Tech", "Auto", "Retail", "Finance"]);
  chart.endUpdate();
    }
  };
})(window);
