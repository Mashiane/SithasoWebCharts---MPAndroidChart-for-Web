(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 81, padded: "081", source: "frmExample081.bas", title: "Material: Deal size", note: "Material bubble chart: translucent Material palette bubbles across deal stages." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: Deal size");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BUBBLE);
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
  chart.setSubtitle("By probability");
  chart.setShowSubtitle(true);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLabelCount(5);
  // 
  const DS0 = chart.AddDataSet("Deals", 0);
  chart.addDataSetBubble(DS0, 0.2, 50, 9);
  chart.addDataSetBubble(DS0, 0.5, 49, 13);
  chart.addDataSetBubble(DS0, 0.6, 41, 8);
  chart.addDataSetBubble(DS0, 0.6, 37, 37);
  chart.addDataSetBubble(DS0, 1.9, 39, 30);
  chart.addDataSetBubble(DS0, 2.3, 28, 10);
  chart.addDataSetBubble(DS0, 2.3, 18, 35);
  chart.addDataSetBubble(DS0, 3.4, 55, 15);
  chart.addDataSetBubble(DS0, 4.1, 41, 31);
  chart.addDataSetBubble(DS0, 4.1, 30, 15);
  chart.addDataSetBubble(DS0, 4.2, 47, 18);
  chart.addDataSetBubble(DS0, 4.6, 67, 30);
  chart.addDataSetBubble(DS0, 4.7, 37, 26);
  chart.addDataSetBubble(DS0, 5.4, 71, 17);
  chart.addDataSetBubble(DS0, 5.8, 74, 24);
  chart.addDataSetBubble(DS0, 5.9, 69, 28);
  chart.setDataSetColors(DS0, [0x962ECC71, 0x963498DB, 0x96F1C40F, 0x96E74C3C]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3"]);
  chart.endUpdate();
    }
  };
})(window);
