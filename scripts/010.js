(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 10, padded: "010", source: "frmExample010.bas", title: "Candlestick", note: "ChartType = CHART_CANDLE. Each point is an OHLC list [high, low, open, close]." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Candlestick");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_CANDLE);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setCandleIncreasingColor(0xFF2E7D32);
  chart.setCandleDecreasingColor(0xFFC62828);
  chart.setCandleShadowWidth(2);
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
