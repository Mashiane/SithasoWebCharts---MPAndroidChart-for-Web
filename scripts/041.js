(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 41, padded: "041", source: "frmExample041.bas", title: "Sine wave bars", note: "Mathematical sine wave oscillating smoothly across 16 columns." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Sine wave bars");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setAxisMinimum(-1.2);
  chart.setAxisMaximum(1.2);
  chart.setXLabelAngle(-90);
  // 
  const DS0 = chart.AddDataSet("Sin(x)", 0);
  const SineVals = [0.0, 0.38, 0.71, 0.92, 1.0, 0.92, 0.71, 0.38, 0.0, -0.38, -0.71, -0.92, -1.0, -0.92, -0.71, -0.38];
  chart.addValues(DS0, SineVals);
  const SineColors = [];
  const SinBlue = 0xFF2196F3;
  const SinRed = 0xFFF44336;
  for (const sv of SineVals) {
    if (sv >= 0) SineColors.push(SinBlue); else SineColors.push(SinRed);
  }
  chart.setDataSetColors(DS0, SineColors);
  chart.addLabels(["0", "22", "45", "67", "90", "112", "135", "157", "180", "202", "225", "247", "270", "292", "315", "337"]);
  chart.endUpdate();
    }
  };
})(window);
