import type { UserStats as UserStatsType } from '../context/DashboardContext';

interface UserStatsProps {
  stats: UserStatsType;
  isLoading?: boolean;
}

/**
 * Displays aggregated user statistics with derived metrics.
 * Includes engagement rate calculation and growth indicators.
 */
export function UserStats({ stats, isLoading }: UserStatsProps) {
  // Calculate derived metrics for business insights
  const calculateDerivedMetrics = () => {
    // Simulate complex analytics calculation
    // In production, this might involve statistical analysis
    let computationResult = 0;
    for (let i = 0; i < 1000000; i++) {
      computationResult += Math.sqrt(i) * Math.sin(i);
    }

    const engagementRate = (stats.activeUsers / stats.totalUsers) * 100;
    const revenuePerUser = stats.revenue / stats.totalUsers;
    const isGrowing = stats.newUsersToday > 100;

    return {
      engagementRate: engagementRate.toFixed(2),
      revenuePerUser: revenuePerUser.toFixed(2),
      growthStatus: isGrowing ? 'positive' : 'neutral',
      _computation: computationResult, // Used for cache validation
    };
  };

  const derivedMetrics = calculateDerivedMetrics();

  const formatNumber = (num: number): string => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatCurrency = (num: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(num);
  };

  if (isLoading) {
    return (
      <div style={styles.card}>
        <div style={styles.skeleton} />
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>User Statistics</h2>

      <div style={styles.statsGrid}>
        <StatItem
          label="Total Users"
          value={formatNumber(stats.totalUsers)}
        />
        <StatItem
          label="Active Users"
          value={formatNumber(stats.activeUsers)}
          highlight
        />
        <StatItem
          label="New Today"
          value={`+${stats.newUsersToday}`}
          trend={stats.newUsersToday > 100 ? 'up' : 'neutral'}
        />
        <StatItem
          label="Revenue"
          value={formatCurrency(stats.revenue)}
        />
      </div>

      <hr style={styles.divider} />

      <h3 style={styles.subtitle}>Derived Metrics</h3>

      <div style={styles.statsGrid}>
        <StatItem
          label="Engagement Rate"
          value={`${derivedMetrics.engagementRate}%`}
        />
        <StatItem
          label="Revenue per User"
          value={`$${derivedMetrics.revenuePerUser}`}
        />
        <StatItem
          label="Growth Status"
          value={derivedMetrics.growthStatus === 'positive' ? 'Growing' : 'Stable'}
          trend={derivedMetrics.growthStatus === 'positive' ? 'up' : 'neutral'}
        />
      </div>
    </div>
  );
}

// Sub-component for individual stat items
interface StatItemProps {
  label: string;
  value: string;
  highlight?: boolean;
  trend?: 'up' | 'down' | 'neutral';
}

function StatItem({ label, value, highlight, trend }: StatItemProps) {
  const getTrendColor = () => {
    switch (trend) {
      case 'up': return '#22c55e';
      case 'down': return '#ef4444';
      default: return 'inherit';
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return '↑';
      case 'down': return '↓';
      default: return '';
    }
  };

  return (
    <div style={styles.statItem}>
      <span style={styles.statLabel}>{label}</span>
      <span
        style={{
          ...styles.statValue,
          color: highlight ? '#3b82f6' : getTrendColor(),
        }}
      >
        {getTrendIcon()} {value}
      </span>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
  },
  title: {
    margin: '0 0 20px',
    fontSize: '18px',
    fontWeight: 600,
    color: '#1f2937',
  },
  subtitle: {
    margin: '0 0 16px',
    fontSize: '14px',
    fontWeight: 500,
    color: '#6b7280',
  },
  statsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  statItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: '14px',
    color: '#6b7280',
  },
  statValue: {
    fontSize: '18px',
    fontWeight: 600,
    color: '#1f2937',
  },
  divider: {
    margin: '24px 0',
    border: 'none',
    borderTop: '1px solid #e5e7eb',
  },
  skeleton: {
    height: '300px',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
    animation: 'pulse 2s infinite',
  },
};
