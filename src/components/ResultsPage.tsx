import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navigation from './Navigation';
import { DetectionChart } from './DetectionChart';

interface PredictionResult {
  instrument?: string;
  name?: string;
  confidence: number;
}

interface ProcessingResultPayload {
  predictions?: PredictionResult[];
  detected_instruments?: PredictionResult[];
  total_chunks?: number;
  processed_chunks?: number;
  // New-format visualization
  timeline_data?: Array<{ start_time: number; end_time: number; detected_instruments: string[]; top_confidence: number; }>;
  confidence_data?: Array<{ instrument: string; mean_confidence: number; max_confidence: number; min_confidence: number; }>;
  detection_data?: Array<{ instrument: string; detection_rate: number; detection_count: number; detected: boolean; }>;
}

interface VisualizationDataPayload {
  summary?: {
    top_instrument?: string;
    top_confidence?: number;
    instruments_detected?: number;
  };
  // Old-format charts used in previous frontend
  confidence_chart?: Array<{ instrument: string; mean_confidence: number; max_confidence: number; min_confidence: number; }>;
  detection_chart?: Array<{ instrument: string; detection_rate: number; detection_count: number; detected: boolean; }>;
  timeline_chart?: Array<{ start_time: number; end_time: number; detected_instruments: string[]; top_confidence: number; }>;
}

interface ProcessingResult {
  success: boolean;
  message?: string;
  archive_id?: number;
  filename?: string;
  processing_results?: ProcessingResultPayload | any;
  visualization_data?: VisualizationDataPayload | any;
  error?: string;
  details?: string;
}

const ResultsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState<ProcessingResult | null>(null);

  useEffect(() => {
    const locationResult = (location.state as any)?.result;
    const storedResult = localStorage.getItem('latestProcessingResult');
    
    if (locationResult) {
      setResult(locationResult);
    } else if (storedResult) {
      try {
        setResult(JSON.parse(storedResult));
      } catch (error) {
        console.error('Error parsing stored result:', error);
        navigate('/');
      }
    } else {
      navigate('/');
    }
  }, [location, navigate]);

  if (!result) {
    return (
      <div>
        <Navigation />
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!result.success) {
    return (
      <div>
        <Navigation />
        <div className="container">
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
            <h1 style={{ color: '#333', marginBottom: '1rem' }}>Processing Failed</h1>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              {result.error || 'An error occurred while processing your audio file.'}
            </p>
            <button 
              onClick={() => navigate('/')} 
              className="btn btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pr = (result.processing_results || {}) as ProcessingResultPayload;
  const vz = (result.visualization_data || {}) as VisualizationDataPayload;

  const predictions = pr.predictions || pr.detected_instruments || [];
  const topPrediction = predictions[0];

  const getInstrumentName = (prediction: PredictionResult): string => {
    return prediction?.instrument || prediction?.name || 'Unknown Instrument';
  };

  // Prefer new-format data, fall back to old-format visualization_data
  const confidenceData = pr.confidence_data || vz.confidence_chart || [];
  const detectionData = pr.detection_data || vz.detection_chart || [];

  const summaryTopInstrument = vz.summary?.top_instrument || (topPrediction ? getInstrumentName(topPrediction) : undefined);
  const summaryTopConfidence = typeof vz.summary?.top_confidence === 'number'
    ? vz.summary?.top_confidence
    : (topPrediction ? topPrediction.confidence : undefined);

  return (
    <div>
      <Navigation />
      
      <div className="container">
        <div className="results-container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎵</div>
            <h1 style={{ color: '#333', marginBottom: '0.5rem' }}>Analysis Complete!</h1>
            <p style={{ color: '#666' }}>
              Results for: <strong>{result.filename}</strong>
            </p>
          </div>

          {/* Summary cards */}
          {(summaryTopInstrument || typeof summaryTopConfidence === 'number' || typeof pr.total_chunks === 'number') && (
            <div className="results-summary" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div className="card">
                <h4 style={{ marginBottom: '0.5rem', color: '#333' }}>Primary Instrument</h4>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#333' }}>{summaryTopInstrument || 'None detected'}</div>
                {typeof summaryTopConfidence === 'number' && (
                  <div style={{ marginTop: '0.5rem', color: '#666' }}>Confidence: {(summaryTopConfidence * 100).toFixed(1)}%</div>
                )}
              </div>
              <div className="card">
                <h4 style={{ marginBottom: '0.5rem', color: '#333' }}>Processing Stats</h4>
                <div className="stat" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', color: '#666' }}>
                  <span>Total Chunks:</span>
                  <span>{pr.total_chunks || 0}</span>
                </div>
                <div className="stat" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', color: '#666' }}>
                  <span>Processed:</span>
                  <span>{pr.processed_chunks || 0}</span>
                </div>
                
              </div>
            </div>
          )}

          {/* Top prediction card */}
          {topPrediction && (
            <div className="card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                {getInstrumentEmoji(getInstrumentName(topPrediction))}
              </div>
              <h2 style={{ color: '#333', marginBottom: '0.5rem' }}>
                {getInstrumentName(topPrediction)}
              </h2>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>
                Confidence: <strong>{Math.round(topPrediction.confidence * 100)}%</strong>
              </p>
            </div>
          )}

          {/* Charts */}


          {(detectionData.length > 0) && (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Detection Overview</h3>
              <DetectionChart data={detectionData} />
            </div>
          )}



          {/* Detected Instruments list */}
          {(confidenceData.length > 0) && (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Detected Instruments</h3>
              <div className="instruments-list">
                {confidenceData.map((item, index) => (
                  <div key={index} className="instrument-result" style={{ marginBottom: '0.75rem' }}>
                    <div className="instrument-name" style={{ fontWeight: 600, marginBottom: '0.25rem', color: '#333' }}>{item.instrument}</div>
                    <div className="confidence-bar">
                      <div 
                        className="confidence-fill"
                        style={{ width: `${item.mean_confidence * 100}%` }}
                      />
                    </div>
                    <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                      {(item.mean_confidence * 100).toFixed(1)}% mean confidence
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button 
              onClick={() => navigate('/')} 
              className="btn btn-primary btn-large"
              style={{ marginRight: '1rem' }}
            >
              Analyze Another File
            </button>
            <button 
              onClick={() => navigate('/about')} 
              className="btn btn-secondary btn-large"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const getInstrumentEmoji = (instrumentName: string): string => {
  const name = instrumentName.toLowerCase();
  
  if (name.includes('sarangi')) return '🎻';
  if (name.includes('bansuri')) return '🎵';
  if (name.includes('madal')) return '🥁';
  if (name.includes('dhimey')) return '🪘';
  if (name.includes('khin')) return '🥁';
  
  return '🎵';
};

export default ResultsPage;
