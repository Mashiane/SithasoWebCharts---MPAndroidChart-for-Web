(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 73, padded: "073", source: "frmExample073.bas", title: "Material: Revenue", note: "Material line chart: Material Design green and blue palette, cubic spline, gradient fill." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: Revenue");
  chart.setShowTitle(true);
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
  const DS0 = chart.AddDataSet("Revenue", 0xFF2ECC71);
  chart.addValues(DS0, [42, 48, 45, 60, 58, 72, 70, 84, 79, 92, 88, 97]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  chart.endUpdate();
    }
  };
})(window);
