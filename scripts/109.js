(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 109, padded: "109", source: "frmExample109.bas", title: "Radial single", note: "Single full ring with flush butt arc ends, Apex circle-chart style." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial single");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setRingLineCap(chart.RING_CAP_BUTT);
  chart.setRadialDashed(true);
  chart.setCenterText("68%");
  chart.setCenterSubtext("Completion");
  chart.setValueFontSize(11);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Completion", 0);
  chart.addValues(DS0, [68]);
  chart.addLabels(["Completion"]);
  chart.endUpdate();
    }
  };
})(window);
