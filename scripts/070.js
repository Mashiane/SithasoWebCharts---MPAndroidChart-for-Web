(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 70, padded: "070", source: "frmExample070.bas", title: "Cyberpunk: Team profile", note: "Cyberpunk radar chart: glowing cyan web, dual neon polygons with alpha 56, bottom legend." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Cyberpunk: Team profile");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADAR);
  chart.setShowValues(false);
  chart.setDrawFilledEnabled(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyCyberpunkTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFF00F0FF);
  chart.setBadgeTextColor(0xFF080B10);
  chart.setSubtitle("Skills, 0 to 100");
  chart.setShowSubtitle(true);
  chart.setFillAlpha(56);
  chart.setLineWidth(2.5);
  chart.setWebLineWidth(1);
  chart.setWebColor(0x5000F0FF);
  chart.setDrawAxisValues(false);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendFontSize(11);
  chart.setLegendFormSize(10);
  // 
  const DS0 = chart.AddDataSet("Last week", 0xFF7928CA);
  chart.addValues(DS0, [50, 85, 40, 90, 80, 45]);
  const DS1 = chart.AddDataSet("This week", 0xFF00F0FF);
  chart.addValues(DS1, [90, 60, 80, 70, 50, 85]);
  chart.addLabels(["Speed", "Power", "Range", "Agility", "Stealth", "Armor"]);
  chart.endUpdate();
    }
  };
})(window);
