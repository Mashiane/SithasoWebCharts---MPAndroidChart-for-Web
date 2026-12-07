(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 52, padded: "052", source: "frmExample052.bas", title: "Animate X and Y", note: "AnimateXY = True animates both X and Y axes simultaneously over the animation duration." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Animate X and Y");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAnimateXYEnabled(true);
  chart.setAnimationDuration(1200);
  chart.setDrawFilledEnabled(true);
  chart.setFillAlpha(60);
  // 
  const DS0 = chart.AddDataSet("Product Line", 0xFF2196F3);
  chart.addValues(DS0, [15, 28, 42, 38, 62, 75]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.endUpdate();
    }
  };
})(window);
