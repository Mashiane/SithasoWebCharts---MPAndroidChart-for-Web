(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 93, padded: "093", source: "frmExample093.bas", title: "Liberty: Budget", note: "Liberty horizontal bar chart: 5 oceanic teal shades, corner radius 11, value labels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Liberty: Budget");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.applyLibertyTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFCCFBF1);
  chart.setBadgeTextColor(0xFF0F766E);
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
  const ThPal = [0xFF2A6D82, 0xFF76AEAF, 0xFF88B4BB, 0xFF94D4D4, 0xFFCFF8F6];
  chart.setPalette(ThPal);
  chart.setExtraOffsets(4, 4, 4, 4);
  // 
  const DS0 = chart.AddDataSet("Budget", 0xFF2A6D82);
  chart.addValues(DS0, [18, 28, 36, 48, 64]);
  chart.setDataSetColors(DS0, [0xFF2A6D82, 0xFF76AEAF, 0xFF88B4BB, 0xFF94D4D4, 0xFFCFF8F6]);
  chart.addLabels(["Other", "Fun", "Travel", "Food", "Rent"]);
  chart.endUpdate();
    }
  };
})(window);
