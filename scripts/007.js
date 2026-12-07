(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 7, padded: "007", source: "frmExample007.bas", title: "Scatter", note: "Scatter plots plain numbers on a numeric x axis, so no labels are needed." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Scatter");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_SCATTER);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  // 
  const DS0 = chart.AddDataSet("Sample points", 0);
  chart.addValues(DS0, [4, 8, 7, 12, 10, 15, 14, 18]);
  chart.endUpdate();
    }
  };
})(window);
