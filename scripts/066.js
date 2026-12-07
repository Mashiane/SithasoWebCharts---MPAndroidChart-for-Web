(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 66, padded: "066", source: "frmExample066.bas", title: "Cyberpunk: Budget", note: "Cyberpunk horizontal bar chart: corner radius 11, neon track shadows, percentage value labels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Cyberpunk: Budget");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.applyCyberpunkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF00F0FF);
  chart.setBadgeTextColor(0xFF080B10);
  chart.setSubtitle("Share of monthly spend");
  chart.setShowSubtitle(true);
  chart.setBarWidth(0.5);
  chart.setBarCornerRadius(11);
  chart.setBarGradient(true);
  chart.setDrawBarShadow(true);
  chart.setDecimals(0);
  chart.setAxisSuffix("%");
  chart.setDrawAxisValues(false);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(80);
  chart.setValueTextColor(0xFFFFFFFF);
  const ThPal = [0xFF00F0FF, 0xFFFF0055, 0xFFFFE600, 0xFF7928CA, 0xFF00FF66];
  chart.setPalette(ThPal);
  chart.setExtraOffsets(4, 4, 4, 4);
  // 
  const DS0 = chart.AddDataSet("Budget", 0xFF00F0FF);
  chart.addValues(DS0, [18, 28, 36, 48, 64]);
  chart.setDataSetColors(DS0, [0xFF00F0FF, 0xFFFF0055, 0xFFFFE600, 0xFF7928CA, 0xFF00FF66]);
  chart.addLabels(["Other", "Fun", "Travel", "Food", "Rent"]);
  chart.endUpdate();
    }
  };
})(window);
