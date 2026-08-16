import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRecipients, getRecipientStats } from '../api';
import CalendarHeatmap from './CalendarHeatmap';
import AlertBanner from './AlertBanner';
import AdherenceTrend from './AdherenceTrend';
import ResponseTiming from './ResponseTiming';
import { IconFlame, IconUserPlus, IconCalendar, IconListWarning, IconChevronRight } from './icons';

export default function Dashboard() {
  const [recipients, setRecipients] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [days, setDays] = useState(7);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getRecipients()
      .then((rows) => {
        setRecipients(rows);
        if (rows.length > 0) setSelectedId(rows[0].id);
      })
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    getRecipientStats(selectedId, days)
      .then(setStats)
      .catch((err) => setError(err.message));
  }, [selectedId, days]);

  return (
    <div className="dashboard-content">
      {error && <p className="error">{error}</p>}

      {recipients.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">
            <IconUserPlus size={24} />
          </span>
          <h2>No care recipients yet</h2>
          <p>Add someone to start sending gentle exercise reminders over WhatsApp.</p>
          <Link className="btn btn-primary" to="/onboard">
            <IconUserPlus size={16} /> Add a recipient
          </Link>
        </div>
      ) : (
        <>
          <div className="controls">
            <div className="field-group">
              <label className="field-label" htmlFor="recipient-select">
                Care recipient
              </label>
              <select
                id="recipient-select"
                value={selectedId || ''}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                {recipients.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="segmented">
              {[7, 30].map((n) => (
                <button
                  key={n}
                  className={days === n ? 'active' : ''}
                  onClick={() => setDays(n)}
                >
                  Last {n} days
                </button>
              ))}
            </div>

            {selectedId && (
              <Link className="btn btn-ghost" to={`/recipients/${selectedId}/plan`}>
                View exercise plan <IconChevronRight size={15} />
              </Link>
            )}
          </div>

          {stats && (
            <>
              <AlertBanner alerts={stats.alerts} />

              <div className="stat-hero-row">
                <div className="hero-card">
                  <span className="hero-card-icon">
                    <IconFlame size={22} />
                  </span>
                  <span className="hero-card-value">{stats.currentStreak}</span>
                  <span className="hero-card-label">Day streak</span>
                  <p className="hero-card-sub">
                    Consistency matters more than intensity — keep the streak going.
                  </p>
                </div>

                <AdherenceTrend trend={stats.adherenceTrend} />
                <ResponseTiming timing={stats.responseTiming} />
              </div>

              <div className="card-grid">
                <div className="card wide">
                  <h2>
                    <IconCalendar size={17} /> Calendar
                  </h2>
                  <CalendarHeatmap calendar={stats.calendar} />
                </div>

                <div className="card wide">
                  <h2>
                    <IconListWarning size={17} /> Most-skipped exercises
                  </h2>
                  {stats.mostSkipped.length === 0 ? (
                    <p className="muted">No skips worth flagging in this range.</p>
                  ) : (
                    <ul className="skip-list">
                      {stats.mostSkipped.map((ex) => (
                        <li key={ex.exerciseId} title={ex.framing}>
                          <span className="skip-list-name">{ex.name}</span>
                          <span className="skip-count">{ex.skipCount}×</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
