(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 64, padded: "064", source: "frmExample064.bas", title: "Cyberpunk: Revenue", note: "Cyberpunk line chart: high-contrast dark neon styling, cubic spline, cyan glow gradient fill, pill tooltip." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Cyberpunk: Revenue");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.applyCyberpunkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF00F0FF);
  chart.setBadgeTextColor(0xFF080B10);
  chart.setSubtitle("Monthly, in k€");
  chart.setShowSubtitle(true);
  chart.setBadgeText("+9.4%");
  chart.setLineMode(chart.MODE_CUBIC_BEZIER);
  chart.setLineWidth(3);
  chart.setDrawCirclesEnabled(false);
  chart.setFillGradient(true);
  chart.setDashedHighlightLine(true);
  chart.setHighlightIndex(9);
  chart.setPillMarkerEnabled(true);
  chart.setAxisMinimum(30);
  chart.setAxisMaximum(110);
  chart.setLabelCount(5);
  chart.setExtraOffsets(6, 8, 6, 4);
  // 
  const DS0 = chart.AddDataSet("Revenue", 0xFF00F0FF);
  chart.addValues(DS0, [42, 48, 45, 60, 58, 72, 70, 84, 79, 92, 88, 97]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  chart.endUpdate();
    }
  };
})(window);
