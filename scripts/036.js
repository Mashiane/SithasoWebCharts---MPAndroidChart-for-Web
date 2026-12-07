(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 36, padded: "036", source: "frmExample036.bas", title: "Legend at top", note: "LegendPosition = LEGEND_TOP moves the legend above the plot." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Legend at top");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setLegendPosition(chart.LEGEND_TOP);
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
