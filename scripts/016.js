(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 16, padded: "016", source: "frmExample016.bas", title: "Stacked columns", note: "A bar value that is itself a List becomes a stack when Stacked = True." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Stacked columns");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setStacked(true);
  chart.setStackLabels(["Product", "Services"]);
  chart.setBarCornerRadius(6);
  // 
  const DS0 = chart.AddDataSet("North", 0);
  chart.addDataSetStack(DS0, [10, 6]);
  chart.addDataSetStack(DS0, [12, 8]);
  chart.addDataSetStack(DS0, [14, 7]);
  chart.addDataSetStack(DS0, [16, 10]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
