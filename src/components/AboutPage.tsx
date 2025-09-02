import React from 'react';
import Navigation from './Navigation';

const AboutPage: React.FC = () => {
  const instruments = [
    {
      name: 'Sarangi',
      description: 'A traditional Nepali string instrument with a rich, soulful sound. It has a distinctive shape and is played with a bow.',
      emoji: '🎻',
      features: ['String instrument', 'Bow-played', 'Rich timbre', 'Traditional Nepali']
    },
    {
      name: 'Bansuri',
      description: 'A bamboo flute that produces melodious, peaceful tones. It is one of the oldest musical instruments in Nepal.',
      emoji: '🎵',
      features: ['Wind instrument', 'Bamboo construction', 'Melodious sound', 'Ancient origins']
    },
    {
      name: 'Madal',
      description: 'A traditional drum with rhythmic, energetic beats. It is the national drum of Nepal and is used in various ceremonies.',
      emoji: '🥁',
      features: ['Percussion instrument', 'Double-headed drum', 'Ceremonial use', 'National symbol']
    },
    {
      name: 'Dhimey',
      description: 'A Nepali percussion instrument with deep, resonant sound. It is commonly used in traditional music and festivals.',
      emoji: '🪘',
      features: ['Percussion instrument', 'Deep resonance', 'Festival music', 'Traditional use']
    }
  ];

  return (
    <div>
      <Navigation />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>About EthnoArchive</h1>
          <p>Discover the magic of traditional Nepali musical instruments through AI-powered classification</p>
        </div>
      </section>

      {/* About Section */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <div className="card">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
            Our Mission
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#666', textAlign: 'center' }}>
            EthnoArchive is dedicated to preserving and promoting the rich musical heritage of Nepal. 
            Our advanced AI system can identify traditional Nepali instruments from audio recordings, 
            helping music enthusiasts, researchers, and cultural preservationists explore the diverse 
            world of Nepali music.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
          How It Works
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📁</div>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>1. Upload Audio</h3>
            <p style={{ color: '#666' }}>
              Upload your audio file in MP3, WAV, FLAC, OGG, M4A, or AAC format. 
              Our system supports files up to 100MB.
            </p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>2. AI Analysis</h3>
            <p style={{ color: '#666' }}>
              Our advanced machine learning model analyzes the audio characteristics 
              to identify the instruments present in the recording.
            </p>
          </div>
          
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>3. Get Results</h3>
            <p style={{ color: '#666' }}>
              Receive detailed results showing the detected instruments 
              with confidence scores and additional information.
            </p>
          </div>
        </div>
      </section>

      {/* Instruments */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
          Supported Instruments
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {instruments.map((instrument, index) => (
            <div key={index} className="card">
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                  {instrument.emoji}
                </div>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>
                  {instrument.name}
                </h3>
                <p style={{ color: '#666', marginBottom: '1.5rem' }}>
                  {instrument.description}
                </p>
              </div>
              
              <div>
                <h4 style={{ color: '#333', marginBottom: '1rem' }}>Key Features:</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {instrument.features.map((feature, featureIndex) => (
                    <li key={featureIndex} style={{ 
                      padding: '0.5rem 0', 
                      borderBottom: featureIndex < instrument.features.length - 1 ? '1px solid #e1e5e9' : 'none',
                      color: '#666'
                    }}>
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technology */}
      <section className="container" style={{ marginTop: '4rem' }}>
        <div className="card">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
            Technology
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem' 
          }}>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Machine Learning</h3>
              <p style={{ color: '#666' }}>
                Advanced neural networks trained on extensive datasets of Nepali instruments
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Audio Processing</h3>
              <p style={{ color: '#666' }}>
                Sophisticated audio analysis using mel-spectrograms and frequency analysis
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#333', marginBottom: '1rem' }}>Real-time Analysis</h3>
              <p style={{ color: '#666' }}>
                Fast processing with results delivered in seconds
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 EthnoArchive. Preserving Nepali musical heritage through technology.</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
