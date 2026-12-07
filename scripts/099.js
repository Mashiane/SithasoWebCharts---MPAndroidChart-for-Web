(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 99, padded: "099", source: "frmExample099.bas", title: "Liberty: Deal size", note: "Liberty bubble chart: oceanic translucent bubbles on mint background." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Liberty: Deal size");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BUBBLE);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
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
  chart.setDataSetColors(DS0, [0x962A6D82, 0x9676AEAF, 0x9688B4BB, 0x9694D4D4]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3"]);
  chart.endUpdate();
    }
  };
})(window);
