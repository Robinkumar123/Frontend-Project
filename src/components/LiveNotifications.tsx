import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useNotificationFeed } from '../hooks/useNotificationFeed';

/** Fixed-position toast stack showing simulated live purchases across the site. */
export default function LiveNotifications() {
  const { feed, dismiss } = useNotificationFeed(true, 8000);
  const [visibleIds, setVisibleIds] = useState<string[]>([]);

  useEffect(() => {
    const latest = feed[feed.length - 1];
    if (!latest) return;
    setVisibleIds((prev) => [...prev, latest.id]);
    const timer = setTimeout(() => {
      setVisibleIds((prev) => prev.filter((id) => id !== latest.id));
      dismiss(latest.id);
    }, 6000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feed]);

  const visible = feed.filter((n) => visibleIds.includes(n.id));

  if (visible.length === 0) return null;

  return (
    <div className="notif-stack" aria-live="polite">
      {visible.map((n) => (
        <div key={n.id} className="notif-toast">
          <FontAwesomeIcon icon={faCircleCheck} className="notif-icon" />
          <div className="flex-grow-1">
            <div className="notif-text">{n.text}</div>
            <div className="notif-time">{n.timeAgo}</div>
          </div>
          <button
            className="btn-vault-ghost p-0 border-0"
            style={{ width: 20, height: 20 }}
            onClick={() => setVisibleIds((prev) => prev.filter((id) => id !== n.id))}
            aria-label="Dismiss notification"
          >
            <FontAwesomeIcon icon={faXmark} size="xs" />
          </button>
        </div>
      ))}
    </div>
  );
}
