(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 101, padded: "101", source: "frmExample101.bas", title: "Nightfall Dark: Orders", note: "Nightfall Dark bar chart: rounded bars on dark canvas, violet highlight bar with pill marker." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightfall Dark: Orders");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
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
  chart.setSubtitle("2025 to 2026");
  chart.setShowSubtitle(true);
  chart.setBarWidth(0.55);
  chart.setBarCornerRadius(7);
  chart.setBarGradient(true);
  chart.setHighlightIndex(5);
  chart.setPillMarkerEnabled(true);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLabelCount(5);
  // 
  const DS0 = chart.AddDataSet("Orders", 0xFF2FB4B6);
  chart.addValues(DS0, [38, 52, 46, 70, 64, 82, 58, 74]);
  chart.setDataSetColors(DS0, [0xFF2FB4B6, 0xFF2FB4B6, 0xFF2FB4B6, 0xFF2FB4B6, 0xFF2FB4B6, 0xFF8B7CF6, 0xFF2FB4B6, 0xFF2FB4B6]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
