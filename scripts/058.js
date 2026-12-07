(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 58, padded: "058", source: "frmExample058.bas", title: "Nightfall: Sessions", note: "Nightfall donut chart: 72% hole, rounded slice ends, 2-line styled center text (44% Mobile), vertical legend on right." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setChartTitle("Nightfall: Sessions");
  chart.setShowTitle(true);
  chart.setChartType(chart.CHART_PIE);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.applyNightfallTheme();
  chart.setTitleBold(true);
  chart.setTitleSize(17);
  chart.setSubtitleSize(13);
  chart.setSubtitle("Last 30 days");
  chart.setShowSubtitle(true);
  chart.setPalette([0xFF2FB4B6, 0xFFF97066, 0xFFF5B041, 0xFF8B7CF6, 0xFF5DD39E]);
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
