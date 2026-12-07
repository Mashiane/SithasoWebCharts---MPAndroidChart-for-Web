(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 85, padded: "085", source: "frmExample085.bas", title: "Pastel: Sessions", note: "Pastel donut chart: elegant muted pastel slices, 72% hole, 2-line center text." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Pastel: Sessions");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyPastelTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setSubtitle("Last 30 days");
  chart.setShowSubtitle(true);
  chart.setPalette([0xFF405980, 0xFF95A57C, 0xFFD9B8A2, 0xFFBF8686, 0xFFB33050]);
  chart.setHoleRadius(72);
  chart.setTransparentCircleRadius(0);
  chart.setDrawRoundedSlices(true);
  chart.setSliceSpace(3);
  chart.setDrawEntryLabels(false);
  chart.setShowValues(false);
  chart.setCenterText("44%");
  chart.setCenterSubtext("Mobile");
  chart.setLegendEnabled(chart.LEGEND_SHOW);
  chart.setLegendPosition(chart.LEGEND_RIGHT);
  chart.setLegendFontSize(12);
  chart.setLegendFormSize(10);
  chart.setExtraOffsets(0, 0, 24, 0);
  // 
  const DS0 = chart.AddDataSet("", 0);
  chart.addValues(DS0, [44, 28, 18, 10]);
  chart.addLabels(["Mobile", "Web", "Desktop", "Other"]);
  chart.endUpdate();
    }
  };
})(window);
