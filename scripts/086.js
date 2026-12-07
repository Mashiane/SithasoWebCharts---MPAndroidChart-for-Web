(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 86, padded: "086", source: "frmExample086.bas", title: "Pastel: Spend", note: "Pastel stacked bar chart: soft pastel stacks across 8 months with corner radius 6." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pastel: Spend");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_COLUMN);
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setFitBars(true);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Period");
  chart.setYAxisTitle("Value");
  chart.applyPastelTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setSubtitle("Stacked, in k€");
  chart.setShowSubtitle(true);
  chart.setStacked(true);
  chart.setStackLabels(["Tech", "Marketing", "Operations"]);
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendPosition(chart.LEGEND_TOP);
  chart.setBarWidth(0.55);
  chart.setPillShape(true);
  chart.setStackGap(3);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setLabelCount(5);
  chart.setDrawValueAboveBar(false);
  chart.setValueFontSize(9);
  chart.setValueTextColor(0xFF2C3E50);
  chart.setValueAngle(-45);
  // 
  const DS0 = chart.AddDataSet("Spend", 0xFF405980);
  chart.addDataSetStack(DS0, [30, 20, 12]);
  chart.addDataSetStack(DS0, [42, 18, 16]);
  chart.addDataSetStack(DS0, [36, 26, 10]);
  chart.addDataSetStack(DS0, [50, 22, 20]);
  chart.addDataSetStack(DS0, [44, 30, 14]);
  chart.addDataSetStack(DS0, [58, 24, 18]);
  chart.addDataSetStack(DS0, [40, 20, 22]);
  chart.addDataSetStack(DS0, [52, 28, 16]);
  chart.setDataSetColors(DS0, [0xFF405980, 0xFF95A57C, 0xFFD9B8A2, 0xFFBF8686, 0xFFB33050]);
  chart.addLabels(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]);
  chart.endUpdate();
    }
  };
})(window);
