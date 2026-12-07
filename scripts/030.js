(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 30, padded: "030", source: "frmExample030.bas", title: "Dashed lines", note: "A series Map with dashed = True draws dashed. Solid and dashed series mix on one chart." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Dashed lines");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setDrawCirclesEnabled(false);
  // 
  const DS0 = chart.AddDataSet("Actual", 0);
  chart.addValues(DS0, [8, 16, 11, 24, 19]);
  const DS1 = chart.AddDataSet("Target", 0);
  chart.addValues(DS1, [14, 14, 18, 18, 22]);
  chart.setDataSetDashed(DS1, true);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
