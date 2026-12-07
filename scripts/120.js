(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 120, padded: "120", source: "frmExample120.bas", title: "Easing bounce", note: "AnimationEasing = EASING_EASE_OUT_BOUNCE. The entrance settles with a bounce instead of the default EaseOutCubic." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Easing bounce");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAnimationEasing(chart.EASING_EASE_OUT_BOUNCE);
  chart.setAnimationDuration(1200);
  chart.setDrawFilledEnabled(true);
  chart.setFillAlpha(60);
  // 
  const DS0 = chart.AddDataSet("Revenue", 0);
  chart.addValues(DS0, [12, 19, 15, 28, 24, 35]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.endUpdate();
    }
  };
})(window);
