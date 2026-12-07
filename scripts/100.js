(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 100, padded: "100", source: "frmExample100.bas", title: "Nightfall Dark: Revenue", note: "Nightfall Dark line chart: dark slate canvas, teal cubic spline, gradient fill, tooltip on October point." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightfall Dark: Revenue");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.applyNightfallDarkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF1E293B);
  chart.setBadgeTextColor(0xFF2FB4B6);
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
  const DS0 = chart.AddDataSet("Revenue", 0xFF2FB4B6);
  chart.addValues(DS0, [42, 48, 45, 60, 58, 72, 70, 84, 79, 92, 88, 97]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  chart.endUpdate();
    }
  };
})(window);
