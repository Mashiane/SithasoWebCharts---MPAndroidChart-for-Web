(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 124, padded: "124", source: "frmExample124.bas", title: "Combo layers", note: "Combo now takes scatter and candle layers too. DrawOrder controls which layer paints on top." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Combo layers");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COMBO);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setDrawOrder("BAR,SCATTER,LINE");
  chart.setShowValues(false);
  // 
  const DS0 = chart.AddBarDataSet("Orders", 0);
  chart.addValues(DS0, [12, 18, 14, 25, 29]);
  const DS1 = chart.AddLineDataSet("Trend", 0);
  chart.addValues(DS1, [10, 13, 17, 19, 24]);
  const DS2 = chart.AddScatterDataSet("Checks", 0);
  chart.addDataSetEntry(DS2, 0, 11);
  chart.addDataSetEntry(DS2, 2, 16);
  chart.addDataSetEntry(DS2, 4, 22);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May"]);
  chart.endUpdate();
    }
  };
})(window);
