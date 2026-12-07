(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 34, padded: "034", source: "frmExample034.bas", title: "Legend hidden", note: "LegendEnabled = LEGEND_HIDE switches the legend off explicitly." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Legend hidden");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("North", 0);
  chart.addValues(DS0, [12, 18, 15, 26]);
  const DS1 = chart.AddDataSet("South", 0);
  chart.addValues(DS1, [8, 14, 20, 22]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr"]);
  chart.endUpdate();
    }
  };
})(window);
