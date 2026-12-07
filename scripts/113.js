(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 113, padded: "113", source: "frmExample113.bas", title: "Radial single dashed", note: "Single ring with Apex-default 4/4 dashes. RingWidth sets the dash thickness." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial single dashed");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setRingWidth(14);
  chart.setRadialDashed(true);
  chart.setRingLineCap(chart.RING_CAP_BUTT);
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
