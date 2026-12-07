(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 13, padded: "013", source: "frmExample013.bas", title: "Polar area", note: "Polar coordinate chart: concentric web rings, radial spokes, rounded petal slices (corner radius = 8, pad angle = 3)." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Polar area");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_POLAR_AREA);
  chart.setHoleRadius(20);
  chart.setSliceCornerRadius(8);
  chart.setPadAngle(3);
  chart.setSliceGradient(true);
  chart.setWebLineWidth(1.2);
  chart.setWebColor(0x3C009688);
  chart.setValueFontSize(11);
  chart.setBadgeText("POLAR");
  chart.setBadgeBackgroundColor(0xFF009688);
  chart.setBadgeTextColor(0xFFFFFFFF);
  chart.setLegendDrawInside(true);
  // 
  const DS0 = chart.AddDataSet("Metrics", 0);
  chart.addValues(DS0, [85, 68, 92, 54, 76, 62]);
  chart.addLabels(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
  chart.endUpdate();
    }
  };
})(window);
