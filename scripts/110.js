(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 110, padded: "110", source: "frmExample110.bas", title: "Radial center image", note: "Clock bitmap in the hollow via RingCenterImage (64dip), value sits below it, Apex hollow image style." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Radial center image");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_RADIAL);
  chart.setShowValues(false);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.setRingCenterImage(LoadBitmap(File.DirAssets, "clock.png"));
  chart.setRadialDashed(true);
  chart.setCenterText("72%");
  chart.setCenterOffsetY(10);
  chart.setValueFontSize(22);
  chart.setLegendEnabled(chart.LEGEND_HIDE);
  // 
  const DS0 = chart.AddDataSet("Time on Task", 0xFF20E647);
  chart.addValues(DS0, [72]);
  chart.addLabels(["Time on Task"]);
  chart.endUpdate();
    }
  };
})(window);
