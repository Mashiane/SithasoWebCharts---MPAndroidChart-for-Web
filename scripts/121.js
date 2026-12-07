(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 121, padded: "121", source: "frmExample121.bas", title: "Percent donut", note: "UsePercentValues = True renders each slice as a share of the total (slices sum to 120, labels show percent)." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Percent donut");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setUsePercentValues(true);
  chart.setCenterText("SHARE");
  // 
  const DS0 = chart.AddDataSet("Share", 0);
  chart.addValues(DS0, [52, 24, 14, 30]);
  chart.addLabels(["Chrome", "Safari", "Firefox", "Other"]);
  chart.endUpdate();
    }
  };
})(window);
