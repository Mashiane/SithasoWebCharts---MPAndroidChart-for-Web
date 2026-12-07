(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 62, padded: "062", source: "frmExample062.bas", title: "Nightfall: Growth", note: "Nightfall combo chart: translucent violet bars and amber cubic spline with hollow dots." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightfall: Growth");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COMBO);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.applyNightfallTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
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
  const DS0 = chart.AddBarDataSet("Users", 0x8C8B7CF6);
  chart.addValues(DS0, [40, 55, 48, 66, 60, 78, 70, 86, 74, 90, 82, 95]);
  const DS1 = chart.AddLineDataSet("Revenue", 0xFFF5B041);
  chart.addValues(DS1, [30, 42, 38, 50, 52, 60, 58, 66, 64, 72, 70, 80]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  chart.endUpdate();
    }
  };
})(window);
