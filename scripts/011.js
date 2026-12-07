(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 11, padded: "011", source: "frmExample011.bas", title: "Combo", note: "Combo mixes shapes. BarWidth sets bar width ratio; line and bar combine seamlessly." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Combo");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COMBO);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setBarWidth(0.65);
  // 
  const DS0 = chart.AddBarDataSet("Revenue", 0);
  chart.addValues(DS0, [12, 18, 14, 25, 29]);
  const DS1 = chart.AddLineDataSet("Trend", 0);
  chart.addValues(DS1, [10, 13, 17, 19, 24]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
