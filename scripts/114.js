(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 114, padded: "114", source: "frmExample114.bas", title: "Radial dashed gauge", note: "Apex dashed gauge: 270 degree dial with gap at the bottom via MaxAngle = 270 and RotationAngle = 225, gradient ticks via RingGradient with default 4/4 dashes, value and name center text with ValueTextColor painting the name." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial dashed gauge");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setMaxAngle(270);
  chart.setRadialDashed(true);
  chart.setRingLineCap(chart.RING_CAP_BUTT);
  chart.setRotationAngle(225);
  chart.setRingWidth(30);
  chart.setRingGradient(true);
  chart.setCenterText("78%");
  chart.setCenterSubtext("Battery Health");
  chart.setCenterOffsetY(56);
  chart.setValueTextColor(0xFF20E647);
  chart.setValueFontSize(12);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Battery Health", 0xFF20E647);
  chart.addValues(DS0, [78]);
  chart.addLabels(["Battery Health"]);
  chart.endUpdate();
    }
  };
})(window);
