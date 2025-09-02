import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navigation from './Navigation';
import { api } from '../services/api';

interface UserArchiveItem {
  archive_id: number;
  username: string;
  file_url: string | null;
  uploaded_at: string;
  top_instrument?: string | null;
  top_confidence?: number | null;
  detection_count: number;
  instruments: Array<{ instrument: string; count: number; max_confidence: number }>;
}

type SortOption = 'date' | 'instrument' | 'confidence';
type SortDirection = 'asc' | 'desc';

const UserProfilePage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [userArchives, setUserArchives] = useState<UserArchiveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchUserArchives = async () => {
      setLoading(true);
      setError('');
      
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Authentication required');
        setLoading(false);
        return;
      }

      const res = await api.getUserArchives(token, 100);
      if (res.success) {
        setUserArchives(res.results || []);
      } else {
        setError(res.error || 'Failed to load your archives');
      }
      setLoading(false);
    };

    fetchUserArchives();
  }, [isAuthenticated, navigate]);

  // Sort user archives based on current sort settings
  const sortedArchives = useMemo(() => {
    const sorted = [...userArchives].sort((a, b) => {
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
        case 'confidence':
          const aConfidence = a.top_confidence || 0;
          const bConfidence = b.top_confidence || 0;
          comparison = aConfidence - bConfidence;
          break;
      }
      
      return sortDirection === 'asc' ? comparison : -comparison;
    });
    
    return sorted;
  }, [userArchives, sortBy, sortDirection]);

  const handleSortChange = (newSortBy: SortOption) => {
    if (sortBy === newSortBy) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortDirection('desc');
    }
  };

  // Calculate profile statistics
  const profileStats = useMemo(() => {
    const totalUploads = userArchives.length;
    const totalDetections = userArchives.reduce((sum, item) => sum + item.detection_count, 0);
    const avgConfidence = userArchives.length > 0 
      ? userArchives.reduce((sum, item) => sum + (item.top_confidence || 0), 0) / userArchives.length
      : 0;
    
    // Get unique instruments
    const instruments = new Set<string>();
    userArchives.forEach(item => {
      if (item.top_instrument) {
        instruments.add(item.top_instrument);
      }
    });

    return {
      totalUploads,
      totalDetections,
      avgConfidence: Math.round(avgConfidence * 100),
      uniqueInstruments: instruments.size,
      favoriteInstrument: getFavoriteInstrument(userArchives)
    };
  }, [userArchives]);

  function getFavoriteInstrument(archives: UserArchiveItem[]): string {
    const instrumentCounts: Record<string, number> = {};
    
    archives.forEach(item => {
      if (item.top_instrument) {
        instrumentCounts[item.top_instrument] = (instrumentCounts[item.top_instrument] || 0) + 1;
      }
    });

    const favorite = Object.entries(instrumentCounts)
      .sort(([,a], [,b]) => b - a)[0];
    
    return favorite ? favorite[0] : 'None detected';
  }

  const handleDeleteArchive = async (archiveId: number) => {
    if (!window.confirm('Are you sure you want to delete this archive? This action cannot be undone.')) {
      return;
    }

    setDeletingId(archiveId);
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Authentication required');
      setDeletingId(null);
      return;
    }

    const res = await api.deleteArchive(archiveId, token);
    if (res.success) {
      setUserArchives(prev => prev.filter(item => item.archive_id !== archiveId));
    } else {
      setError(res.error || 'Failed to delete archive');
    }
    setDeletingId(null);
  };

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <div>
      <Navigation />
      
      {/* Profile Header */}
      <section className="profile-header" style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '3rem 0',
        color: 'white',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            {/* Profile Avatar */}
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              border: '4px solid rgba(255, 255, 255, 0.3)'
            }}>
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>

            {/* Profile Info */}
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                @{user?.username}
              </h1>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '1rem' }}>
                Music Enthusiast • Instrument Explorer
              </p>
              
              {/* Profile Stats */}
              <div style={{ 
                display: 'flex', 
                gap: '2rem',
                flexWrap: 'wrap'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {profileStats.totalUploads}
                  </div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Uploads</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {profileStats.totalDetections}
                  </div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Detections</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {profileStats.uniqueInstruments}
                  </div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Instruments</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {profileStats.avgConfidence}%
                  </div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Avg Confidence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container" style={{ marginTop: '2rem' }}>
        
        {/* Quick Stats Card */}
        <div className="profile-stats-card">
          <h3 style={{ color: '#333', marginBottom: '1rem' }}>Your Music Journey</h3>
          <div className="profile-stats-grid">
            <div className="profile-stat-item">
              <div className="profile-stat-icon">🎵</div>
              <div className="profile-stat-value">{profileStats.favoriteInstrument}</div>
              <div className="profile-stat-label">Favorite Instrument</div>
            </div>
            <div className="profile-stat-item">
              <div className="profile-stat-icon">📊</div>
              <div className="profile-stat-value">{profileStats.avgConfidence}%</div>
              <div className="profile-stat-label">Success Rate</div>
            </div>
            <div className="profile-stat-item">
              <div className="profile-stat-icon">🎯</div>
              <div className="profile-stat-value">{profileStats.totalDetections}</div>
              <div className="profile-stat-label">Total Detections</div>
            </div>
          </div>
        </div>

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
                  <span style={{ color: '#666', fontWeight: 600 }}>Sort your uploads:</span>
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
                    onClick={() => handleSortChange('confidence')}
                    className={`sort-button ${sortBy === 'confidence' ? 'active' : ''}`}
                  >
                    🎯 Confidence
                    {sortBy === 'confidence' && (
                      <span style={{ fontSize: '0.8rem' }}>
                        {sortDirection === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </button>
                </div>
                
                <div style={{ color: '#666', fontSize: '0.9rem', fontWeight: 600 }}>
                  📊 {sortedArchives.length} uploads
                </div>
              </div>
            </div>

            {/* User's Uploads Grid */}
            {sortedArchives.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎵</div>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>No uploads yet</h3>
                <p style={{ color: '#666', marginBottom: '2rem' }}>
                  Start your musical journey by uploading your first audio file!
                </p>
                <button 
                  onClick={() => navigate('/')} 
                  className="btn btn-primary btn-large"
                >
                  Upload Your First Audio
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {sortedArchives.map((item) => (
                  <div key={item.archive_id} className="card" style={{ position: 'relative', paddingBottom: '3rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <div style={{ fontWeight: 700, color: '#333' }}>@{item.username}</div>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>
                        {new Date(item.uploaded_at).toLocaleString()}
                      </div>
                    </div>

                    {item.file_url ? (
                      <audio controls style={{ width: '100%' }} src={item.file_url} />
                    ) : (
                      <div style={{ color: '#666' }}>No audio preview available</div>
                    )}

                    <div style={{ marginTop: '0.75rem' }}>
                      <div style={{ color: '#333', fontWeight: 600 }}>Detected Instrument</div>
                      <div style={{ color: '#666' }}>
                        {item.top_instrument ? 
                          `${item.top_instrument} (${item.top_confidence ? Math.round(item.top_confidence * 100) : 0}%)` : 
                          'No clear detection'
                        }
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

                    <button
                      onClick={() => handleDeleteArchive(item.archive_id)}
                      disabled={deletingId === item.archive_id}
                      style={{
                        position: 'absolute',
                        bottom: '1rem',
                        right: '1rem',
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        cursor: deletingId === item.archive_id ? 'not-allowed' : 'pointer',
                        opacity: deletingId === item.archive_id ? 0.6 : 1,
                        fontSize: '0.9rem'
                      }}
                    >
                      {deletingId === item.archive_id ? '🗑️ Deleting...' : '🗑️ Delete'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfilePage;
