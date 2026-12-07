(function (global) {
  'use strict';
  global.__b4xPage = {
    meta: { index: 54, padded: "054", source: "frmExample054.bas", title: "Realtime streaming", note: "Live dynamic data feed updated at 60ms. Tap chart to pause/resume, long-press to clear." },
    build: function (chart, controls) {
  chart.beginUpdate();
  chart.setXAxisPosition(chart.XAXIS_BOTTOM);
  chart.setShowValues(false);
  chart.setLegendEnabled(chart.LEGEND_AUTO);
  chart.setXAxisTitle("Samples");
  chart.setYAxisTitle("Voltage (mV)");
  chart.setDrawCirclesEnabled(false);
  chart.setLineWidth(2.5);
  chart.setAxisMinimum(0);
  chart.setAxisMaximum(100);
  chart.setChartTitle("Realtime Live Feed");
  chart.setShowTitle(true);
  chart.setSubtitle("Tap chart to Pause/Resume stream");
  chart.setShowSubtitle(true);
  // 
  const DS0 = chart.AddDataSet("Live Sensor", 0xFF03A9F4);
  chart.endUpdate();

  let counter = 0;
  let running = true;
  const tick = () => {
    if (!running) return;
    counter += 1;
    const wave = 50 + Math.sin(counter * 0.12) * 25 + Math.cos(counter * 0.28) * 10 + ((Math.random() * 5) - 2.5);
    chart.addRealtimeValue(wave, 0, 35);
  };
  for (let k = 0; k < 12; k++) tick();
  const timer = setInterval(tick, 60);
  const onClick = () => {
    running = !running;
    chart.setSubtitle(running ? 'Streaming active (tap to pause)' : 'Streaming paused (tap to resume)');
    chart.setShowSubtitle(true);
  };
  const onLong = () => {
    chart.clearValues();
    counter = 0;
    chart.setSubtitle('Chart values cleared!');
    chart.setShowSubtitle(true);
  };
  chart.on('chartclicked', onClick);
  chart.on('chartlongclicked', onLong);
  return () => { clearInterval(timer); chart.off('chartclicked', onClick); chart.off('chartlongclicked', onLong); };
    }
  };
})(window);
