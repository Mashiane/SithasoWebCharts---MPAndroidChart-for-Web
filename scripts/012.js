(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 12, padded: "012", source: "frmExample012.bas", title: "Nightingale rose", note: "Nightingale Rose: equal sector angles, radius by value, 28% donut hole, slice corner radius = 8, pad angle = 4." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightingale rose");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_POLAR_AREA);
  chart.setHoleRadius(28);
  chart.setSliceCornerRadius(8);
  chart.setPadAngle(4);
  chart.setSliceGradient(true);
  chart.setCenterText("ROSE");
  chart.setCenterSubtext("Petals");
  chart.setValueFontSize(11);
  chart.setDrawWebEnabled(false);
  chart.setBadgeText("ROSE");
  chart.setBadgeBackgroundColor(0xFFE91E63);
  chart.setBadgeTextColor(0xFFFFFFFF);
  chart.setLegendDrawInside(true);
  // 
  const DS0 = chart.AddDataSet("Visits", 0);
  chart.addValues(DS0, [42, 38, 33, 29, 25, 21, 17, 13]);
  chart.addLabels(["Direct", "Email", "Affiliate", "Video", "Search", "Social", "Display", "Brand"]);
  chart.endUpdate();
    }
  };
})(window);
