(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 65, padded: "065", source: "frmExample065.bas", title: "Cyberpunk: Orders", note: "Cyberpunk bar chart: neon rounded bars on dark canvas, pink highlight bar with pill marker." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Cyberpunk: Orders");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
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
  const DS0 = chart.AddDataSet("Orders", 0xFF00F0FF);
  chart.addValues(DS0, [38, 52, 46, 70, 64, 82, 58, 74]);
  chart.setDataSetColors(DS0, [0xFF00F0FF, 0xFF00F0FF, 0xFF00F0FF, 0xFF00F0FF, 0xFF00F0FF, 0xFFFF0055, 0xFF00F0FF, 0xFF00F0FF]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
