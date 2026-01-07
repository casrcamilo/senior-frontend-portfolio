import { useDashboard } from '../context/DashboardContext';
import type { UserStats as UserStatsType } from '../context/DashboardContext';
import { UserStats } from './UserStats';
import { ActivityFeed } from './ActivityFeed';
import { ThemeToggle } from './ThemeToggle';
import { SearchBox } from './SearchBox';

/**
 * Main dashboard container component.
 * Orchestrates the layout and data flow between child components.
 */
export function Dashboard() {
  const {
    theme,
    userStats,
    activities,
    searchQuery,
    selectedActivityId,
    setSelectedActivityId,
    isLoading,
  } = useDashboard();

  // Filter activities based on search query
  const filteredActivities = activities.filter(activity =>
    activity.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Prepare stats data for the UserStats component
  const statsData: UserStatsType = {
    totalUsers: userStats.totalUsers,
    activeUsers: userStats.activeUsers,
    newUsersToday: userStats.newUsersToday,
    revenue: userStats.revenue,
  };

  // Handler for activity selection
  const handleActivitySelect = (id: string) => {
    setSelectedActivityId(id);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: theme === 'dark' ? '#1a1a2e' : '#f5f5f5',
        color: theme === 'dark' ? '#eee' : '#333',
        padding: '20px',
        transition: 'background-color 0.3s, color 0.3s',
      }}
    >
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          maxWidth: '1400px',
          margin: '0 auto 30px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 600 }}>
            Analytics Dashboard
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '14px', opacity: 0.7 }}>
            Real-time user activity and metrics
          </p>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <SearchBox />
          <ThemeToggle />
        </div>
      </header>

      <main
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(300px, 400px) 1fr',
          gap: '24px',
          maxWidth: '1400px',
          margin: '0 auto',
        }}
      >
        <UserStats stats={statsData} isLoading={isLoading} />
        <ActivityFeed
          activities={filteredActivities}
          selectedId={selectedActivityId}
          onSelect={handleActivitySelect}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}
