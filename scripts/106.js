(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 106, padded: "106", source: "frmExample106.bas", title: "Nightfall Dark: Team profile", note: "Nightfall Dark radar chart: translucent web, dual skill polygons with alpha 56, bottom legend." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightfall Dark: Team profile");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADAR);
  chart.setShowValues(false);
  chart.setDrawFilledEnabled(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyNightfallDarkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF1E293B);
  chart.setBadgeTextColor(0xFF2FB4B6);
  chart.setSubtitle("Skills, 0 to 100");
  chart.setShowSubtitle(true);
  chart.setFillAlpha(56);
  chart.setLineWidth(2.5);
  chart.setWebLineWidth(1);
  chart.setWebColor(0x5094A3B8);
  chart.setDrawAxisValues(false);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendFontSize(11);
  chart.setLegendFormSize(10);
  // 
  const DS0 = chart.AddDataSet("Last week", 0xFF8B7CF6);
  chart.addValues(DS0, [50, 85, 40, 90, 80, 45]);
  const DS1 = chart.AddDataSet("This week", 0xFF2FB4B6);
  chart.addValues(DS1, [90, 60, 80, 70, 50, 85]);
  chart.addLabels(["Speed", "Power", "Range", "Agility", "Stealth", "Armor"]);
  chart.endUpdate();
    }
  };
})(window);
