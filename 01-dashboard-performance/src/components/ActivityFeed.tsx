import { ActivityItem } from './ActivityItem';
import type { Activity } from '../context/DashboardContext';

interface ActivityFeedProps {
  activities: Activity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  isLoading?: boolean;
}

/**
 * Displays a scrollable feed of recent activity items.
 * Supports selection state and search filtering (filtered upstream).
 */
export function ActivityFeed({
  activities,
  selectedId,
  onSelect,
  isLoading,
}: ActivityFeedProps) {
  if (isLoading) {
    return (
      <div style={styles.card}>
        <h2 style={styles.title}>Recent Activity</h2>
        <div style={styles.skeleton} />
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h2 style={styles.title}>Recent Activity</h2>
        <span style={styles.count}>{activities.length} items</span>
      </div>

      <div style={styles.feedContainer}>
        {activities.length > 0 ? (
          activities.map((activity) => (
            <ActivityItem
              key={activity.id}
              activity={activity}
              isSelected={selectedId === activity.id}
              onSelect={onSelect}
            />
          ))
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={styles.emptyState}>
      <span style={styles.emptyIcon}>🔍</span>
      <p style={styles.emptyText}>No activities match your search</p>
      <p style={styles.emptySubtext}>Try adjusting your search terms</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  title: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 600,
    color: '#1f2937',
  },
  count: {
    fontSize: '13px',
    color: '#6b7280',
    backgroundColor: '#f3f4f6',
    padding: '4px 10px',
    borderRadius: '12px',
  },
  feedContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    maxHeight: '500px',
    overflowY: 'auto',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 24px',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  emptyText: {
    margin: '0 0 4px',
    fontSize: '16px',
    fontWeight: 500,
    color: '#374151',
  },
  emptySubtext: {
    margin: 0,
    fontSize: '14px',
    color: '#6b7280',
  },
  skeleton: {
    height: '400px',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
  },
};
