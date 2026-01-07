import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// Types for the dashboard domain
export interface Activity {
  id: string;
  type: 'login' | 'purchase' | 'view' | 'share';
  description: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  revenue: number;
}

interface DashboardContextType {
  // State
  theme: 'light' | 'dark';
  searchQuery: string;
  selectedActivityId: string | null;
  activities: Activity[];
  userStats: UserStats;
  isLoading: boolean;

  // Actions
  setTheme: (theme: 'light' | 'dark') => void;
  setSearchQuery: (query: string) => void;
  setSelectedActivityId: (id: string | null) => void;
  refreshData: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

// Mock data - in production this would come from API
const mockActivities: Activity[] = [
  { id: '1', type: 'login', description: 'User john@example.com logged in', timestamp: new Date('2024-01-15T10:30:00') },
  { id: '2', type: 'purchase', description: 'Order #12345 completed - $299.99', timestamp: new Date('2024-01-15T10:25:00') },
  { id: '3', type: 'view', description: 'Product page viewed 1,234 times', timestamp: new Date('2024-01-15T10:20:00') },
  { id: '4', type: 'share', description: 'Campaign shared on social media', timestamp: new Date('2024-01-15T10:15:00') },
  { id: '5', type: 'login', description: 'User jane@example.com logged in', timestamp: new Date('2024-01-15T10:10:00') },
  { id: '6', type: 'purchase', description: 'Order #12344 completed - $149.50', timestamp: new Date('2024-01-15T10:05:00') },
  { id: '7', type: 'view', description: 'Dashboard accessed by admin', timestamp: new Date('2024-01-15T10:00:00') },
  { id: '8', type: 'share', description: 'Report exported to PDF', timestamp: new Date('2024-01-15T09:55:00') },
  { id: '9', type: 'login', description: 'User admin@company.com logged in', timestamp: new Date('2024-01-15T09:50:00') },
  { id: '10', type: 'purchase', description: 'Bulk order #12343 - $2,450.00', timestamp: new Date('2024-01-15T09:45:00') },
  { id: '11', type: 'view', description: 'Analytics report generated', timestamp: new Date('2024-01-15T09:40:00') },
  { id: '12', type: 'share', description: 'Dashboard link shared via Slack', timestamp: new Date('2024-01-15T09:35:00') },
];

const mockStats: UserStats = {
  totalUsers: 15420,
  activeUsers: 3847,
  newUsersToday: 127,
  revenue: 84350.75,
};

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [activities] = useState<Activity[]>(mockActivities);
  const [userStats] = useState<UserStats>(mockStats);
  const [isLoading, setIsLoading] = useState(false);

  // Persist theme preference
  useEffect(() => {
    const saved = localStorage.getItem('dashboard-theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dashboard-theme', theme);
  }, [theme]);

  // Simulate data refresh - TODO: connect to real API
  const refreshData = () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  // Bundle all state and actions for consumers
  const value: DashboardContextType = {
    theme,
    searchQuery,
    selectedActivityId,
    activities,
    userStats,
    isLoading,
    setTheme,
    setSearchQuery,
    setSelectedActivityId,
    refreshData,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

/**
 * Hook to access dashboard state and actions.
 * Must be used within a DashboardProvider.
 *
 * @example
 * const { theme, setTheme, userStats } = useDashboard();
 */
export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}
