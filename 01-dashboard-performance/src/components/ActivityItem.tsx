import React from 'react';
import type { Activity } from '../context/DashboardContext';

interface ActivityItemProps {
  activity: Activity;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const TYPE_CONFIG = {
  login: { icon: '👤', color: '#3b82f6', label: 'Login' },
  purchase: { icon: '💳', color: '#22c55e', label: 'Purchase' },
  view: { icon: '👁️', color: '#f59e0b', label: 'View' },
  share: { icon: '🔗', color: '#8b5cf6', label: 'Share' },
} as const;

/**
 * Individual activity item component.
 * Displays activity details with type-specific styling.
 * Memoized to prevent unnecessary re-renders in the feed.
 */
export const ActivityItem = React.memo(function ActivityItem({
  activity,
  isSelected,
  onSelect,
}: ActivityItemProps) {
  const config = TYPE_CONFIG[activity.type];

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleClick = () => {
    onSelect(activity.id);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px',
        borderRadius: '8px',
        cursor: 'pointer',
        backgroundColor: isSelected ? '#eff6ff' : '#f9fafb',
        border: `2px solid ${isSelected ? '#3b82f6' : 'transparent'}`,
        transition: 'all 0.15s ease',
      }}
    >
      {/* Type Icon */}
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: config.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          flexShrink: 0,
        }}
      >
        {config.icon}
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            margin: 0,
            fontSize: '14px',
            fontWeight: 500,
            color: '#1f2937',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {activity.description}
        </p>
        <span style={{ fontSize: '12px', color: '#6b7280' }}>
          {formatTime(activity.timestamp)}
        </span>
      </div>

      {/* Type Badge */}
      <span
        style={{
          padding: '4px 10px',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 500,
          backgroundColor: `${config.color}15`,
          color: config.color,
          flexShrink: 0,
        }}
      >
        {config.label}
      </span>
    </div>
  );
});
