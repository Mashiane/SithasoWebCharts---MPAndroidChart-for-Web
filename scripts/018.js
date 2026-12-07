(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 18, padded: "018", source: "frmExample018.bas", title: "Value alignment", note: "Same stacked bars, but ValueAlign = VALUE_ALIGN_LEFT parks each value at the segment start. CENTER is the default; VALUE_ALIGN_RIGHT mirrors it." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Value alignment");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.setStacked(true);
  chart.setStackLabels(["Direct", "Organic", "Social"]);
  chart.setBarCornerRadius(6);
  chart.setBarWidth(0.55);
  chart.setDrawValueAboveBar(false);
  chart.setValueFontSize(9);
  chart.setValueTextColor(0xFFFFFFFF);
  chart.setValueAlign(chart.VALUE_ALIGN_LEFT);
  chart.setLegendPosition(chart.LEGEND_TOP);
  // 
  const DS0 = chart.AddDataSet("Traffic", 0);
  chart.addDataSetStack(DS0, [35, 25, 15]);
  chart.addDataSetStack(DS0, [28, 32, 20]);
  chart.addDataSetStack(DS0, [40, 22, 18]);
  chart.addDataSetStack(DS0, [30, 26, 24]);
  chart.addLabels(["Desktop", "Mobile", "Tablet", "Console"]);
  chart.endUpdate();
    }
  };
})(window);
