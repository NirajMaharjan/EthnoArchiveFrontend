import React, { useEffect, useState, useMemo } from 'react';
import Navigation from './Navigation';
import { api } from '../services/api';

interface FeedItem {
  archive_id: number;
  username: string;
  file_url: string | null;
  uploaded_at: string;
  top_instrument?: string | null;
  top_confidence?: number | null;
  detection_count: number;
  instruments: Array<{ instrument: string; count: number; max_confidence: number }>;
}

type SortOption = 'date' | 'instrument' | 'uploader';
type SortDirection = 'asc' | 'desc';

const BrowseArchivePage: React.FC = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  useEffect(() => {
    const fetchFeed = async () => {
      setLoading(true);
      setError('');
      const res = await api.getArchivesFeed(30);
      if (res.success) {
        setItems(res.results || []);
      } else {
        setError(res.error || 'Failed to load feed');
      }
      setLoading(false);
    };
    fetchFeed();
  }, []);

  // Sort items based on current sort settings
  const sortedItems = useMemo(() => {
    const sorted = [...items].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.uploaded_at).getTime() - new Date(b.uploaded_at).getTime();
          break;
        case 'instrument':
          const aInstrument = a.top_instrument || '';
          const bInstrument = b.top_instrument || '';
          comparison = aInstrument.localeCompare(bInstrument);
          break;
        case 'uploader':
          comparison = a.username.localeCompare(b.username);
          break;
      }
      
      return sortDirection === 'asc' ? comparison : -comparison;
    });
    
    return sorted;
  }, [items, sortBy, sortDirection]);

  const handleSortChange = (newSortBy: SortOption) => {
    if (sortBy === newSortBy) {
      // Toggle direction if same sort option
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Set new sort option with default direction
      setSortBy(newSortBy);
      setSortDirection('desc');
    }
  };

  return (
    <div>
      <Navigation />
      <div className="container" style={{ marginTop: '2rem' }}>
        <h1 style={{ color: 'white', textAlign: 'center', marginBottom: '1.5rem' }}>Browse Archives</h1>

        {loading && (
          <div className="loading"><div className="spinner" /></div>
        )}

        {error && (
          <div className="card" style={{ borderLeft: '4px solid #c33', color: '#c33' }}>{error}</div>
        )}

        {!loading && !error && (
          <>
            {/* Sorting Controls */}
            <div className="sort-controls">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: '#666', fontWeight: 600 }}>Sort by:</span>
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => handleSortChange('date')}
                    className={`sort-button ${sortBy === 'date' ? 'active' : ''}`}
                  >
                    📅 Date
                    {sortBy === 'date' && (
                      <span style={{ fontSize: '0.8rem' }}>
                        {sortDirection === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleSortChange('instrument')}
                    className={`sort-button ${sortBy === 'instrument' ? 'active' : ''}`}
                  >
                    🎵 Instrument
                    {sortBy === 'instrument' && (
                      <span style={{ fontSize: '0.8rem' }}>
                        {sortDirection === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleSortChange('uploader')}
                    className={`sort-button ${sortBy === 'uploader' ? 'active' : ''}`}
                  >
                    👤 Uploader
                    {sortBy === 'uploader' && (
                      <span style={{ fontSize: '0.8rem' }}>
                        {sortDirection === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                </div>
                
                <div style={{ color: '#666', fontSize: '0.9rem', fontWeight: 600 }}>
                  📊 {sortedItems.length} items
                </div>
              </div>
            </div>

            {/* Archive Items Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {sortedItems.map((item) => (
              <div key={item.archive_id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ fontWeight: 700, color: '#333' }}>@{item.username}</div>
                  <div style={{ color: '#666', fontSize: '0.9rem' }}>{new Date(item.uploaded_at).toLocaleString()}</div>
                </div>

                {item.file_url ? (
                  <audio controls style={{ width: '100%' }} src={item.file_url} />
                ) : (
                  <div style={{ color: '#666' }}>No audio preview available</div>
                )}

                <div style={{ marginTop: '0.75rem' }}>
                  <div style={{ color: '#333', fontWeight: 600 }}>Detected Instrument</div>
                  <div style={{ color: '#666' }}>
                    {item.top_instrument ? `${item.top_instrument} (${item.top_confidence ? Math.round(item.top_confidence * 100) : 0}%)` : 'No clear detection'}
                  </div>
                </div>

                {item.instruments && item.instruments.length > 0 && (
                  <div style={{ marginTop: '0.75rem' }}>
                    <div style={{ color: '#333', fontWeight: 600, marginBottom: '0.25rem' }}>All Instruments</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {item.instruments.map((ins, idx) => (
                        <span key={idx} className="btn btn-secondary" style={{ padding: '6px 10px' }}>
                          {ins.instrument} · {Math.round(ins.max_confidence * 100)}%
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BrowseArchivePage;
