(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 14, padded: "014", source: "frmExample014.bas", title: "Half donut gauge", note: "Half Doughnut Gauge: IsDonut = True, MaxAngle = 180, RotationAngle = 180, HoleRadius = 65%." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Half donut gauge");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setHoleRadius(65);
  chart.setMaxAngle(180);
  chart.setRotationAngle(180);
  chart.setCenterText("85%");
  chart.setCenterSubtext("SCORE");
  chart.setSliceCornerRadius(8);
  chart.setPadAngle(3);
  chart.setSliceGradient(true);
  chart.setShowValues(false);
  chart.setValueFontSize(11);
  chart.setBadgeText("GAUGE");
  chart.setBadgeBackgroundColor(0xFF2196F3);
  chart.setBadgeTextColor(0xFFFFFFFF);
  // 
  const DS0 = chart.AddDataSet("Health", 0);
  chart.addValues(DS0, [15, 25, 40, 20]);
  chart.setDataSetColors(DS0, [0xFFEF4444, 0xFFF59E0B, 0xFF10B981, 0xFF3B82F6]);
  chart.addLabels(["Critical", "Warning", "Normal", "Optimal"]);
  chart.endUpdate();
    }
  };
})(window);
