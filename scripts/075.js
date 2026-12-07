(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 75, padded: "075", source: "frmExample075.bas", title: "Material: Budget", note: "Material horizontal bar chart: 5 Material category colors, corner radius 11, value labels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Material: Budget");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.applyMaterialTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setBadgeBackgroundColor(0xFFE8F5E9);
  chart.setBadgeTextColor(0xFF2E7D32);
  chart.setSubtitle("Share of monthly spend");
  chart.setShowSubtitle(true);
  chart.setBarWidth(0.5);
  chart.setBarCornerRadius(11);
  chart.setBarGradient(true);
  chart.setDrawBarShadow(true);
  chart.setDecimals(0);
  chart.setAxisSuffix("%");
  chart.setDrawAxisValues(false);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(80);
  const ThPal = [0xFF2ECC71, 0xFF3498DB, 0xFFF1C40F, 0xFFE74C3C, 0xFF9B59B6];
  chart.setPalette(ThPal);
  chart.setExtraOffsets(4, 4, 4, 4);
  // 
  const DS0 = chart.AddDataSet("Budget", 0xFF2ECC71);
  chart.addValues(DS0, [18, 28, 36, 48, 64]);
  chart.setDataSetColors(DS0, [0xFF2ECC71, 0xFF3498DB, 0xFFF1C40F, 0xFFE74C3C, 0xFF9B59B6]);
  chart.addLabels(["Other", "Fun", "Travel", "Food", "Rent"]);
  chart.endUpdate();
    }
  };
})(window);
