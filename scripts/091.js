(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 91, padded: "091", source: "frmExample091.bas", title: "Liberty: Revenue", note: "Liberty line chart: oceanic teal and mint palette, mint canvas, cubic spline gradient fill." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Liberty: Revenue");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.applyLibertyTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFCCFBF1);
  chart.setBadgeTextColor(0xFF0F766E);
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
  const DS0 = chart.AddDataSet("Revenue", 0xFF2A6D82);
  chart.addValues(DS0, [42, 48, 45, 60, 58, 72, 70, 84, 79, 92, 88, 97]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  chart.endUpdate();
    }
  };
})(window);
