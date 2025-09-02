import React from 'react';

interface DetectionData {
  instrument: string;
  detection_rate: number;
  detection_count: number;
  detected: boolean;
}

interface DetectionChartProps {
  data: DetectionData[];
}

export const DetectionChart: React.FC<DetectionChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="no-data">No detection data available</div>;
  }

  return (
    <div className="detection-chart">
      {data.map((item, index) => (
        <div key={index} className={`detection-item ${item.detected ? 'detected' : 'not-detected'}`}>
          <div className="instrument-label">{item.instrument}</div>
          <div className="detection-info">
            <div className="detection-rate-bar">
              <div 
                className="detection-fill"
                style={{ width: `${item.detection_rate * 100}%` }}
              />
              <span className="detection-text">
                {(item.detection_rate * 100).toFixed(1)}%
              </span>
            </div>
            <div className="detection-count">
              {item.detection_count} chunks
            </div>
            <div className={`detection-status ${item.detected ? 'positive' : 'negative'}`}>
              {item.detected ? '✓ Detected' : '✗ Not Detected'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
