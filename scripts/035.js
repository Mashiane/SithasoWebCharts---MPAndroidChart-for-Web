(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 35, padded: "035", source: "frmExample035.bas", title: "Legend at bottom", note: "LegendPosition = LEGEND_BOTTOM moves the legend under the plot." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Legend at bottom");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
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
