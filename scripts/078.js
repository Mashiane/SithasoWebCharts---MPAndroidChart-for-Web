(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 78, padded: "078", source: "frmExample078.bas", title: "Material: ACME Corp", note: "Material candlestick chart: Material Green (up) and Material Red (down) filled bodies." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: ACME Corp");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_CANDLE);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.applyMaterialTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFE8F5E9);
  chart.setBadgeTextColor(0xFF2E7D32);
  chart.setSubtitle("5 min candles");
  chart.setShowSubtitle(true);
  chart.setBadgeText("+2.1%");
  chart.setCandleIncreasingColor(0xFF2ECC71);
  chart.setCandleDecreasingColor(0xFFE74C3C);
  chart.setCandleIncreasingFill(true);
  chart.setCandleBarSpace(0.25);
  chart.setAxisMinimum(80);
  chart.setAxisMaximum(160);
  chart.setLabelCount(5);
  // 
  const DS0 = chart.AddDataSet("ACME", 0);
  chart.addDataSetCandle(DS0, 129, 114, 118, 127);
  chart.addDataSetCandle(DS0, 138, 126, 127, 133);
  chart.addDataSetCandle(DS0, 135, 123, 133, 126);
  chart.addDataSetCandle(DS0, 127, 119, 126, 123);
  chart.addDataSetCandle(DS0, 131, 121, 123, 127);
  chart.addDataSetCandle(DS0, 132, 126, 127, 127);
  chart.addDataSetCandle(DS0, 139, 126, 127, 136);
  chart.addDataSetCandle(DS0, 137, 128, 136, 133);
  chart.addDataSetCandle(DS0, 146, 131, 133, 142);
  chart.addDataSetCandle(DS0, 150, 137, 142, 149);
  chart.addDataSetCandle(DS0, 150, 142, 149, 144);
  chart.addDataSetCandle(DS0, 149, 141, 144, 148);
  chart.addDataSetCandle(DS0, 150, 147, 148, 148);
  chart.addDataSetCandle(DS0, 150, 143, 148, 148);
  chart.addDataSetCandle(DS0, 151, 141, 148, 145);
  chart.addDataSetCandle(DS0, 146, 137, 145, 138);
  chart.addDataSetCandle(DS0, 143, 130, 138, 134);
  chart.addDataSetCandle(DS0, 138, 131, 134, 133);
  chart.addDataSetCandle(DS0, 135, 123, 133, 127);
  chart.addDataSetCandle(DS0, 137, 122, 127, 134);
  chart.addLabels(["Mon", "", "Tue", "", "Wed", "", "Thu", "", "Fri", "", "Mon", "", "Tue", "", "Wed", "", "Thu", "", "Fri", ""]);
  chart.endUpdate();
    }
  };
})(window);
