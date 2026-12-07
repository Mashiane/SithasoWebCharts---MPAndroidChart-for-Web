(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 20, padded: "020", source: "frmExample020.bas", title: "Pill stacked bars", note: "Horizontal stacked bars with PillShape = True and capsule sections separated by StackGap." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pill stacked bars");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.setStacked(true);
  chart.setStackLabels(["Desktop", "Mobile", "Tablet"]);
  chart.setPillShape(true);
  chart.setStackGap(4);
  chart.setBarWidth(0.55);
  chart.setDrawValueAboveBar(false);
  chart.setValueFontSize(9);
  chart.setValueTextColor(0xFFFFFFFF);
  chart.setLegendPosition(chart.LEGEND_TOP);
  // 
  const DS0 = chart.AddDataSet("Channels", 0);
  chart.addDataSetStack(DS0, [42, 28, 18]);
  chart.addDataSetStack(DS0, [35, 30, 22]);
  chart.addDataSetStack(DS0, [48, 25, 15]);
  chart.addDataSetStack(DS0, [32, 38, 20]);
  chart.addLabels(["Desktop", "Mobile", "Tablet", "Console"]);
  chart.endUpdate();
    }
  };
})(window);
