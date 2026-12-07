(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 79, padded: "079", source: "frmExample079.bas", title: "Material: Team profile", note: "Material radar chart: Material purple and blue dual skill polygons, bottom legend." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: Team profile");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADAR);
  chart.setShowValues(false);
  chart.setDrawFilledEnabled(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyMaterialTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFE8F5E9);
  chart.setBadgeTextColor(0xFF2E7D32);
  chart.setSubtitle("Skills, 0 to 100");
  chart.setShowSubtitle(true);
  chart.setFillAlpha(56);
  chart.setLineWidth(2.5);
  chart.setWebLineWidth(1);
  chart.setWebColor(0xFF64748B);
  chart.setDrawAxisValues(false);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendFontSize(11);
  chart.setLegendFormSize(10);
  // 
  const DS0 = chart.AddDataSet("Last week", 0xFFE74C3C);
  chart.addValues(DS0, [50, 85, 40, 90, 80, 45]);
  const DS1 = chart.AddDataSet("This week", 0xFF2ECC71);
  chart.addValues(DS1, [90, 60, 80, 70, 50, 85]);
  chart.addLabels(["Speed", "Power", "Range", "Agility", "Stealth", "Armor"]);
  chart.endUpdate();
    }
  };
})(window);
