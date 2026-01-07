import { useDashboard } from '../context/DashboardContext';

/**
 * Search input component for filtering activities.
 * Updates search query in real-time via context.
 */
export function SearchBox() {
  const { searchQuery, setSearchQuery, theme } = useDashboard();

  const isDark = theme === 'dark';

  return (
    <div style={{ position: 'relative' }}>
      <span
        style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '14px',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        🔍
      </span>
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search activities..."
        aria-label="Search activities"
        style={{
          width: '240px',
          padding: '10px 16px 10px 38px',
          borderRadius: '8px',
          border: `1px solid ${isDark ? '#374151' : '#d1d5db'}`,
          backgroundColor: isDark ? '#1f2937' : '#ffffff',
          color: isDark ? '#f9fafb' : '#1f2937',
          fontSize: '14px',
          outline: 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#3b82f6';
          e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = isDark ? '#374151' : '#d1d5db';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}
