(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 84, padded: "084", source: "frmExample084.bas", title: "Pastel: Budget", note: "Pastel horizontal bar chart: 5 soft editorial colors, percentage value labels." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pastel: Budget");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_BAR);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Value");
  chart.setYAxisTitle("Category");
  chart.applyPastelTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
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
  const ThPal = [0xFF405980, 0xFF95A57C, 0xFFD9B8A2, 0xFFBF8686, 0xFFB33050];
  chart.setPalette(ThPal);
  chart.setExtraOffsets(4, 4, 4, 4);
  // 
  const DS0 = chart.AddDataSet("Budget", 0xFF405980);
  chart.addValues(DS0, [18, 28, 36, 48, 64]);
  chart.setDataSetColors(DS0, [0xFF405980, 0xFF95A57C, 0xFFD9B8A2, 0xFFBF8686, 0xFFB33050]);
  chart.addLabels(["Other", "Fun", "Travel", "Food", "Rent"]);
  chart.endUpdate();
    }
  };
})(window);
