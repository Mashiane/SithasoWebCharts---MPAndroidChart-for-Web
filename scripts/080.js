(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 80, padded: "080", source: "frmExample080.bas", title: "Material: Growth", note: "Material combo chart: translucent Material purple bars with yellow cubic spline." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: Growth");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COMBO);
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
  chart.setSubtitle("Bars: users · line: revenue");
  chart.setShowSubtitle(true);
  chart.setBarWidth(0.5);
  chart.setBarCornerRadius(4);
  chart.setLineWidth(3);
  chart.setLineMode(chart.MODE_CUBIC_BEZIER);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLabelCount(5);
  // 
  const DS0 = chart.AddBarDataSet("Users", 0x8C9B59B6);
  chart.addValues(DS0, [40, 55, 48, 66, 60, 78, 70, 86, 74, 90, 82, 95]);
  const DS1 = chart.AddLineDataSet("Revenue", 0xFFF1C40F);
  chart.addValues(DS1, [30, 42, 38, 50, 52, 60, 58, 66, 64, 72, 70, 80]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  chart.endUpdate();
    }
  };
})(window);
