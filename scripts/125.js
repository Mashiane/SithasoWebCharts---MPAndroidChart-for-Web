(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 125, padded: "125", source: "frmExample125.bas", title: "Axis chrome", note: "Full axis chrome: grid background, borders, axis line color and width, a red zero line, and headroom via SpaceTop and SpaceBottom." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Axis chrome");
  chart.setShowTitle(true);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setDrawGridBackground(true);
  chart.setGridBackgroundColor(0xFFF8FAFC);
  chart.setDrawBorders(true);
  chart.setBorderColor(0xFF94A3B8);
  chart.setBorderWidth(1.5);
  chart.setAxisLineColor(0xFF0F172A);
  chart.setAxisLineWidth(2);
  chart.setDrawZeroLine(true);
  chart.setZeroLineColor(0xFFEF4444);
  chart.setZeroLineWidth(2);
  chart.setSpaceTop(25);
  chart.setSpaceBottom(25);
  // 
  const DS0 = chart.AddDataSet("Delta", 0);
  chart.addValues(DS0, [-8, 5, -3, 12, -6, 9]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]);
  chart.endUpdate();
    }
  };
})(window);
