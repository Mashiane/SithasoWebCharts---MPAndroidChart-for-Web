(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 97, padded: "097", source: "frmExample097.bas", title: "Liberty: Team profile", note: "Liberty radar chart: oceanic dual skill polygons on soft mint web, bottom legend." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Liberty: Team profile");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADAR);
  chart.setShowValues(false);
  chart.setDrawFilledEnabled(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyLibertyTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFCCFBF1);
  chart.setBadgeTextColor(0xFF0F766E);
  chart.setSubtitle("Skills, 0 to 100");
  chart.setShowSubtitle(true);
  chart.setFillAlpha(56);
  chart.setLineWidth(2.5);
  chart.setWebLineWidth(1);
  chart.setWebColor(0x5076AEAF);
  chart.setDrawAxisValues(false);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendFontSize(11);
  chart.setLegendFormSize(10);
  // 
  const DS0 = chart.AddDataSet("Last week", 0xFF94D4D4);
  chart.addValues(DS0, [50, 85, 40, 90, 80, 45]);
  const DS1 = chart.AddDataSet("This week", 0xFF2A6D82);
  chart.addValues(DS1, [90, 60, 80, 70, 50, 85]);
  chart.addLabels(["Speed", "Power", "Range", "Agility", "Stealth", "Armor"]);
  chart.endUpdate();
    }
  };
})(window);
