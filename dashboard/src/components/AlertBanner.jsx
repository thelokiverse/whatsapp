import { IconCheckCircle, IconAlertTriangle } from './icons';

export default function AlertBanner({ alerts }) {
  if (!alerts || alerts.length === 0) {
    return (
      <div className="alert-banner alert-banner-ok">
        <IconCheckCircle size={18} /> On track - no action needed right now.
      </div>
    );
  }

  return (
    <div className="alert-banner-stack">
      {alerts.map((alert) => (
        <div key={alert.type} className="alert-banner alert-banner-warning">
          <IconAlertTriangle size={18} /> {alert.message}
        </div>
      ))}
    </div>
  );
}
