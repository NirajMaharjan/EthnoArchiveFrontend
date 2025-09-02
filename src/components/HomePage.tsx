import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navigation from './Navigation';
import { api } from '../services/api';

interface FeaturedInstrument {
  id: string;
  name: string;
  description: string;
  emoji: string;
}

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, []);

  const handleFileSelect = (file: File) => {
    // Validate file type
    const allowedTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/ogg', 'audio/mp4', 'audio/aac'];
    const allowedExtensions = ['.mp3', '.wav', '.flac', '.ogg', '.m4a', '.aac'];
    
    const isValidType = allowedTypes.includes(file.type) || 
                       allowedExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
    
    if (!isValidType) {
      setUploadError('Please select a valid audio file (MP3, WAV, FLAC, OGG, M4A, AAC)');
      return;
    }

    // Validate file size (max 100MB)
    if (file.size > 100 * 1024 * 1024) {
      setUploadError('File size must be less than 100MB');
      return;
    }

    setSelectedFile(file);
    setUploadError('');
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setIsUploading(true);
    setUploadError('');

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setUploadError('Please login to upload files');
        navigate('/login');
        return;
      }

      const response = await api.uploadAndProcessAudio(selectedFile, token);
      
      if (response.success) {
        localStorage.setItem('latestProcessingResult', JSON.stringify(response));
        navigate('/results', { state: { result: response } });
      } else {
        setUploadError(response.error || 'Upload and processing failed');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      
      // Handle specific error cases
      if (error.message.includes('401')) {
        setUploadError('Session expired. Please login again.');
        localStorage.removeItem('token');
        navigate('/login');
      } else if (error.message.includes('400')) {
        setUploadError('Invalid file or request. Please check your file and try again.');
      } else if (error.message.includes('Authentication token required')) {
        setUploadError('Please login to upload files');
        navigate('/login');
      } else if (error.message.includes('No file provided')) {
        setUploadError('Please select a file first');
      } else {
        setUploadError(error.message || 'Network error occurred. Please try again.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  const featuredInstruments: FeaturedInstrument[] = [
    {
      id: 'sarangi',
      name: 'Sarangi',
      description: 'Traditional Nepali string instrument with rich, soulful sound',
      emoji: '/violin.png'
    },
    {
      id: 'bansuri',
      name: 'Bansuri',
      description: 'Bamboo flute producing melodious, peaceful tones',
      emoji: '/flute.png'
    },
    {
      id: 'khin',
      name: 'Khin',
      description: 'Traditional Nepali percussion instrument with rhythmic beats',
      emoji: '/drum.png'
    },
    {
      id: 'madal',
      name: 'Madal',
      description: 'Traditional drum with rhythmic, energetic beats',
      emoji: '/drums.png'
    },
    {
      id: 'dhimey',
      name: 'Dhimey',
      description: 'Nepali percussion instrument with deep, resonant sound',
      emoji: '/drumss.png'
    }
  ];

  return (
    <div>
      <Navigation />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Discover the Magic of Nepali Instruments</h1>
          <p>Upload your audio and let AI identify traditional Nepali musical instruments</p>
          
          {!isAuthenticated && (
            <div style={{ marginTop: '2rem' }}>
              <button 
                onClick={() => navigate('/signup')} 
                className="btn btn-primary btn-large"
                style={{ marginRight: '1rem' }}
              >
                Get Started
              </button>
              <button 
                onClick={() => navigate('/login')} 
                className="btn btn-secondary btn-large"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Upload Section */}
      <section className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
        <div className="card">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
            Upload Your Audio File
          </h2>
          
          <div
            className={`upload-area ${isDragOver ? 'dragover' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <div className="upload-icon"><img src="/music.png" width={24} height={24} alt="" /></div>
            <h3>Drop your audio file here</h3>
            <p>or click to browse</p>
            <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
              Supports: MP3, WAV, FLAC, OGG, M4A, AAC (Max 100MB)
            </p>
          </div>

          <input
            id="file-input"
            type="file"
            accept="audio/*"
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />

          {selectedFile && (
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
              <p><strong>Selected:</strong> {selectedFile.name}</p>
              <button 
                onClick={handleUpload}
                disabled={isUploading}
                className="btn btn-primary btn-large"
                style={{ marginTop: '1rem' }}
              >
                {isUploading ? 'Processing...' : 'Analyze Instrument'}
              </button>
            </div>
          )}

          {uploadError && (
            <div style={{ 
              marginTop: '1rem', 
              padding: '1rem', 
              backgroundColor: '#fee', 
              color: '#c33', 
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              {uploadError}
            </div>
          )}
        </div>
      </section>

      {/* Featured Instruments */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
          Featured Instruments
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem' 
        }}>
          {featuredInstruments.map((instrument, index) => (
            <div 
              key={index} 
              className="card" 
              style={{ 
                textAlign: 'center', 
                cursor: 'pointer',
                transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                
              }}
              onClick={() => navigate(`/instrument/${instrument.id}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                <img src={instrument.emoji} alt={instrument.name} width={70} height={70} />
              </div>
              <h3 style={{ marginBottom: '1rem', color: '#333' }}>
                {instrument.name}
              </h3>
              <p style={{ color: '#666' }}>
                {instrument.description}
              </p>
              <div style={{ 
                marginTop: '1rem', 
                color: '#667eea', 
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>
                Learn More →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 EthnoArchive. Discover the beauty of Nepali music.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
