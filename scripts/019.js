(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 19, padded: "019", source: "frmExample019.bas", title: "Pill stacked columns", note: "Stacked columns with PillShape = True, floating capsule sections, and stack gap." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pill stacked columns");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setAnimate(true);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setStacked(true);
  chart.setStackLabels(["Solar", "Wind", "Hydro"]);
  chart.setPillShape(true);
  chart.setStackGap(4);
  chart.setBarWidth(0.55);
  chart.setDrawValueAboveBar(false);
  chart.setValueFontSize(9);
  chart.setValueTextColor(0xFFFFFFFF);
  chart.setLegendPosition(chart.LEGEND_TOP);
  // 
  const DS0 = chart.AddDataSet("Energy", 0);
  chart.addDataSetStack(DS0, [30, 20, 15]);
  chart.addDataSetStack(DS0, [25, 35, 18]);
  chart.addDataSetStack(DS0, [22, 28, 25]);
  chart.addDataSetStack(DS0, [38, 24, 20]);
  chart.addLabels(["Q1", "Q2", "Q3", "Q4"]);
  chart.endUpdate();
    }
  };
})(window);
