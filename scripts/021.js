(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 21, padded: "021", source: "frmExample021.bas", title: "Pill columns", note: "Regular single columns rendered as full rounded pill capsules via PillShape = True." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pill columns");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setPillShape(true);
  chart.setBarWidth(0.5);
  chart.setValueFontSize(10);
  // 
  const DS0 = chart.AddDataSet("Conversion", 0);
  chart.addValues(DS0, [45, 68, 52, 85, 73, 90]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.endUpdate();
    }
  };
})(window);
