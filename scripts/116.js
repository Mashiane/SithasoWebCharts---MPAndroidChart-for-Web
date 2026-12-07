(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 116, padded: "116", source: "frmExample116.bas", title: "Radial semi", note: "Half dial via MaxAngle = 180 and RotationAngle = 270. Same rings, gauge look." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial semi");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setMaxAngle(180);
  chart.setRingDashLength(0);
  chart.setRingDashSpace(0);
  chart.setRingLineCap(chart.RING_CAP_BUTT);
  chart.setRotationAngle(270);
  chart.setCenterText("76%");
  chart.setCenterSubtext("Complete");
  chart.setValueFontSize(11);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Completion", 0);
  chart.addValues(DS0, [76]);
  chart.addLabels(["Completion"]);
  chart.endUpdate();
    }
  };
})(window);
