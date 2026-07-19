// =============================================================================
// components/ResultsScreen.jsx — Post-test results dashboard
//
// Layout (top → bottom):
//   1. Hero   — big WPM + PB badge
//   2. Pills  — accuracy · raw wpm · time · chars · errors · consistency
//   3. Chart  — WPM-over-time sparkline (only when data exists)
//   4. All-time bar — best · avg · tests · total time
//   5. Restart prompt
// =============================================================================

window.GameComponents = window.GameComponents || {};

window.GameComponents.ResultsScreen = function ResultsScreen({ stats, chartData, onRestart }) {
  const { useMemo } = React;

  // ── Current run (always the first entry after finishGame saves it) ──────────
  const run   = stats.history[0] || { wpm: 0, rawWpm: 0, accuracy: 0, time: 0, chars: 0 };
  const isNewPB = stats.history.length > 0 && run.wpm > 0 && run.wpm === stats.bestWPM;

  // ── Derived: errors from accuracy + total chars ─────────────────────────────
  const correctChars = run.chars > 0 ? Math.round(run.accuracy / 100 * run.chars) : 0;
  const errors       = Math.max(0, run.chars - correctChars);

  // ── Derived: consistency % from WPM timeline (lower stdDev = higher %) ──────
  const consistency = useMemo(() => {
    if (chartData.length < 3) return null;
    const vals = chartData.map(d => d.wpm);
    const mean = vals.reduce((s, v) => s + v, 0) / vals.length;
    if (mean === 0) return null;
    const stdDev = Math.sqrt(vals.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / vals.length);
    return Math.max(0, Math.round(100 - (stdDev / mean) * 100));
  }, [chartData]);

  // ── All-time: average excludes the current run ───────────────────────────────
  const prevRuns = stats.history.slice(1);
  const avgWPM   = prevRuns.length > 0
    ? Math.round(prevRuns.reduce((s, r) => s + r.wpm, 0) / prevRuns.length)
    : null;

  // ── All-time: total time typed ───────────────────────────────────────────────
  const totalSec = stats.totalTimeTyped || 0;
  const timeDisplay = totalSec >= 3600
    ? `${Math.floor(totalSec / 3600)}h ${Math.floor((totalSec % 3600) / 60)}m`
    : totalSec >= 60
    ? `${Math.floor(totalSec / 60)}m ${totalSec % 60}s`
    : `${totalSec}s`;

  // ── Format test duration ─────────────────────────────────────────────────────
  const runTime = run.time >= 60
    ? `${Math.floor(run.time / 60)}m ${run.time % 60}s`
    : `${run.time}s`;

  // ── Reusable pill ────────────────────────────────────────────────────────────
  const Pill = ({ label, value, dim }) => (
    <div className="stat-pill">
      <span className="stat-pill-label">{label}</span>
      <span className={`stat-pill-value${dim ? ' error' : ''}`}>{value}</span>
    </div>
  );

  // ── Reusable all-time stat ────────────────────────────────────────────────────
  const AlltimeStat = ({ label, value }) => (
    <div className="alltime-stat">
      <span className="alltime-stat-label">{label}</span>
      <span className="alltime-stat-value">{value}</span>
    </div>
  );

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="results-container">

      {/* 1. Hero — WPM + PB */}
      <div className="results-hero">
        <div>
          <div className="results-hero-label">wpm</div>
          <div className="results-hero-wpm">{run.wpm}</div>
          <div className="results-hero-meta">
            <span className="results-hero-sub">net speed · raw {run.rawWpm}</span>
          </div>
        </div>
        {isNewPB && <span className="pb-badge">New Best</span>}
      </div>

      {/* 2. Stat pills — no duplicates, each metric appears once */}
      <div className="results-pills">
        <Pill label="accuracy"    value={`${run.accuracy}%`} />
        <Pill label="time"        value={runTime} />
        <Pill label="characters"  value={run.chars} />
        <Pill label="errors"      value={errors} dim={errors > 0} />
        {consistency !== null && (
          <Pill label="consistency" value={`${consistency}%`} />
        )}
      </div>

      {/* 3. WPM chart — only if enough timeline data exists */}
      {chartData.length > 1 && (
        <div className="chart-container">
          <div className="chart-header">
            <span className="chart-title">WPM over time</span>
            {consistency !== null && (
              <span className="chart-consistency">{consistency}% consistent</span>
            )}
          </div>
          <div style={{ width: '100%', height: 160 }}>
            <Recharts.ResponsiveContainer>
              <Recharts.LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <Recharts.XAxis
                  dataKey="time"
                  stroke="var(--border)"
                  tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
                  tickFormatter={v => `${v}s`}
                />
                <Recharts.YAxis
                  stroke="var(--border)"
                  tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
                />
                <Recharts.Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 6,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--text-primary)',
                  }}
                  formatter={v => [`${v} wpm`, 'speed']}
                  labelFormatter={v => `${v}s`}
                />
                <Recharts.Line
                  type="monotone"
                  dataKey="wpm"
                  stroke="var(--accent)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: 'var(--accent)', strokeWidth: 0 }}
                />
              </Recharts.LineChart>
            </Recharts.ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 4. All-time summary — only when there are previous runs */}
      {stats.totalTests > 1 && (
        <div className="results-alltime">
          <span className="results-alltime-label">all time</span>
          <div className="results-alltime-stats">
            <AlltimeStat label="best"  value={`${stats.bestWPM} wpm`} />
            {avgWPM !== null && (
              <AlltimeStat label="avg"  value={`${avgWPM} wpm`} />
            )}
            <AlltimeStat label="tests" value={stats.totalTests} />
            <AlltimeStat label="typed" value={timeDisplay} />
          </div>
        </div>
      )}


      {/* 5. Restart */}
      <div className="restart-container">
        <button
          className="settings-option-btn active"
          style={{ padding: '0.75rem 2.5rem' }}
          onClick={onRestart}
        >
          Practice Again
        </button>
      </div>


    </div>
  );
};
