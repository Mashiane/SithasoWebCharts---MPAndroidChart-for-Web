(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 47, padded: "047", source: "frmExample047.bas", title: "Single series colors", note: "Single series where each bar has an individual color via NewSeriesColors." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Single series colors");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Browser");
  chart.setYAxisTitle("Market Share (%)");
  chart.setValueTextColor(0xFF232F3E);
  chart.setAxisSuffix("%");
  // 
  const DS0 = chart.AddDataSet("Market Share", 0);
  chart.addValues(DS0, [62.5, 18.2, 5.4, 4.8, 3.1, 6.0]);
  chart.setDataSetColors(DS0, [0xFF4285F4, 0xFF34A853, 0xFFFBBC05, 0xFFEA4335, 0xFF9C27B0, 0xFF00BCD4]);
  chart.addLabels(["Chrome", "Safari", "Edge", "Firefox", "Opera", "Other"]);
  chart.endUpdate();
    }
  };
})(window);
