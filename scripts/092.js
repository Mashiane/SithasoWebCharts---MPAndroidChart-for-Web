(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 92, padded: "092", source: "frmExample092.bas", title: "Liberty: Orders", note: "Liberty bar chart: oceanic teal columns on mint card, highlight bar with pill marker." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Liberty: Orders");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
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
  const DS0 = chart.AddDataSet("Orders", 0xFF2A6D82);
  chart.addValues(DS0, [38, 52, 46, 70, 64, 82, 58, 74]);
  chart.setDataSetColors(DS0, [0xFF2A6D82, 0xFF2A6D82, 0xFF2A6D82, 0xFF2A6D82, 0xFF2A6D82, 0xFF94D4D4, 0xFF2A6D82, 0xFF2A6D82]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
