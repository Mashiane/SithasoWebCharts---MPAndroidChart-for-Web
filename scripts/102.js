(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 102, padded: "102", source: "frmExample102.bas", title: "Nightfall Dark: Budget", note: "Nightfall Dark horizontal bar chart: corner radius 11, dark track shadow, percentage value labels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightfall Dark: Budget");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.applyNightfallDarkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF1E293B);
  chart.setBadgeTextColor(0xFF2FB4B6);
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
  chart.setValueTextColor(0xFFE2E8F0);
  const ThPal = [0xFF2FB4B6, 0xFFF97066, 0xFFF5B041, 0xFF8B7CF6, 0xFF5DD39E];
  chart.setPalette(ThPal);
  chart.setExtraOffsets(4, 4, 4, 4);
  // 
  const DS0 = chart.AddDataSet("Budget", 0xFF2FB4B6);
  chart.addValues(DS0, [18, 28, 36, 48, 64]);
  chart.setDataSetColors(DS0, [0xFF2FB4B6, 0xFFF97066, 0xFFF5B041, 0xFF8B7CF6, 0xFF5DD39E]);
  chart.addLabels(["Other", "Fun", "Travel", "Food", "Rent"]);
  chart.endUpdate();
    }
  };
})(window);
