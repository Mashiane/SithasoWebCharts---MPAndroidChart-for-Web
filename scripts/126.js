(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 126, padded: "126", source: "frmExample126.bas", title: "Candle style", note: "CandleShadowColor recolors the wicks independently of the candle bodies." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Candle style");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_CANDLE);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setCandleDecreasingColor(0xFFC62828);
  chart.setCandleIncreasingColor(0xFF2E7D32);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setCandleShadowColor(0xFF0F172A);
  chart.setCandleShadowWidth(2);
  chart.setShowValues(false);
  // 
  const DS0 = chart.AddDataSet("Stock", 0);
  const Cs = [[125, 95, 100, 120], [135, 110, 122, 115], [118, 90, 114, 95], [130, 92, 96, 128], [140, 120, 125, 138]];
  for (let i = 0; i < Cs.length; i++) {
    const C = Cs[i];
  chart.addDataSetCandle(DS0, C[0], C[1], C[2], C[3]);
  }
  chart.addLabels(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  chart.endUpdate();
    }
  };
})(window);
