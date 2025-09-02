import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from './Navigation';

interface InstrumentData {
  name: string;
  emoji: string;
  description: string;
  history: string;
  construction: string;
  playingTechnique: string;
  culturalSignificance: string;
  imagePlaceholder: string;
}

const instrumentData: Record<string, InstrumentData> = {
  bansuri: {
    name: 'Bansuri',
    emoji: '/flute.png',
    description: 'The Bansuri is a traditional bamboo flute that produces melodious, peaceful tones. It is one of the most ancient and revered instruments in Nepali classical music.',
    history: 'Bansuri is made by bamboo with holes on it and it is blown from one end. It is a very popular instrument not only in Asia, but globally. The size of the bansuri differs according to its different scales. The Bansuris with lower scales are big and thicker whereas the ones with the higher scales are smaller. There are seven holes in a Bansuri. In the seven holes, one is used for blowing while the other six each have a relative note progression according to itself. In these six holes fingers are used to press or open the holes to get the desired note. When a musical group performs the Bansuri usually plays the lead. Murali is also a type of Bansuri which is made up of wood and its has a higher tone. The Murali is used predominantly in Newar communities.',
    construction: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    playingTechnique: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    culturalSignificance: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    imagePlaceholder: '/bansuri.png'
  },
  khin: {
    name: 'Khin',
    emoji: '/drum.png',
    description: 'The Khin is a traditional Nepali percussion instrument that produces rhythmic, energetic beats. It is commonly used in folk music and cultural celebrations.',
    history: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    construction: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    playingTechnique: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    culturalSignificance: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    imagePlaceholder: '/khin.png'
  },
  sarangi: {
    name: 'Sarangi',
    emoji: '/violin.png',
    description: 'The Sarangi is a traditional Nepali string instrument with a rich, soulful sound. It is often called the "voice of the mountains" due to its expressive capabilities.',
    history: 'The sarangi belongs to the Gandharva caste and was traditionally used as a storytelling instrument. It is a four-string instrument that usually produces C, C and G, G notes and is played with a bow. The structure of a Sarangi is very interesting; it has got no fret boards or fingering frets- notes are changed by putting fingers in-between the strings and shortening the length of vibrations. It has no joints and traditionally the body is carved out of a single block of Khhira wood, but is often replaced these days by Saaj wood. A wooden key is used to tune the strings and a small piece of wooden block is used as a bridge on top of the skin piece. The traditional horsetail bow is often replaced by a nylon bow now.',
    construction: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    playingTechnique: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    culturalSignificance: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    imagePlaceholder: '/sarangi.png'
  },
  madal: {
    name: 'Madal',
    emoji: '/drums.png',
    description: 'The Madal is a traditional drum with rhythmic, energetic beats. It is the national drum of Nepal and is used in various cultural and religious ceremonies.',
    history: 'The madal is a double-headed Nepali drum made of hand-carved wood and water buffalo hide. Its skins are made in the same way as the Tabla, with two layers on both sides and a black paste called Khari is applied in several layers to produce the desired sound. The strips of material at the sides of the drum may be moved to adjust its pitch. The madal is often used in processions, such as the parading of deities through the streets, religious holidays such as Dasain and Tihar, weddings, and everyday gatherings. It has a strap that is usually worn over the head or on the waist, leaving both hands free to strike the two ends of the drum.',
    construction: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    playingTechnique: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    culturalSignificance: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    imagePlaceholder: '/madal.png'
  },
  dhimey: {
    name: 'Dhimey',
    emoji: '/drumss.png',
    description: 'The Dhimey is a Nepali percussion instrument with a deep, resonant sound. It is commonly used in traditional music and cultural performances.',
    history: 'The Dhimay, known for producing multiple reverberating echos, originates in the Kirati period. Constructed traditionally from a cylindrical hollowed tree trunk, the Dhimay is made of brass and other metals these days. It has skin pads at both ends; the left skin is known as Nasah, and the right skin is called Mankah or Haima. Mankah carries a tuning paste inside. Skin straps are used to fasten the skin on both ends. The dhimay is played by beating one side with a bamboo stick that has a spiral head and by hand on the other side. When a musical group performs the Bansuri usually plays the lead. Murali is also a type of Bansuri which is made up of wood and its has a higher tone. The Murali is used predominantly in Newar communities',
    construction: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    playingTechnique: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    culturalSignificance: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    imagePlaceholder: '/dhimey.png'
  }
};

const InstrumentDetailsPage: React.FC = () => {
  const { instrumentId } = useParams<{ instrumentId: string }>();
  const navigate = useNavigate();

  if (!instrumentId || !instrumentData[instrumentId]) {
    return (
      <div>
        <Navigation />
        <div className="container" style={{ marginTop: '2rem', textAlign: 'center' }}>
          <h1>Instrument Not Found</h1>
          <p>The requested instrument could not be found.</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const instrument = instrumentData[instrumentId];

  return (
    <div>
      <Navigation />
      
      {/* Hero Section */}
      <section className="hero" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', color: 'white' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
              <img src={instrument.emoji} alt={instrument.name} width={70} height={70} />
            </div>
            <h1>{instrument.name}</h1>
            <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
              {instrument.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container" style={{ marginTop: '2rem',color:'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Featured Image */}
          <div style={{ marginBottom: '3rem' }}>
            <img 
              src={instrument.imagePlaceholder} 
              alt={instrument.name}
              style={{ 
                width: '100%', 
                height: '50%', 
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}
            />
          </div>

          {/* History Section */}
          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ color: '#ffffff', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
              History & Origins
            </h2>
            <p style={{ lineHeight: '1.8', color: '#ffffff', fontSize: '1.1rem' }}>
              {instrument.history}
            </p>
          </section>

          {/* Construction Section */}
          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ color: '#ffffff', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
              Construction & Materials
            </h2>
            <p style={{ lineHeight: '1.8', color: '#ffffff', fontSize: '1.1rem' }}>
              {instrument.construction}
            </p>
          </section>

          {/* Playing Technique Section */}
          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ color: '#ffffff', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
              Playing Technique
            </h2>
            <p style={{ lineHeight: '1.8', color: '#ffffff', fontSize: '1.1rem' }}>
              {instrument.playingTechnique}
            </p>
          </section>

          {/* Cultural Significance Section */}
          <section style={{ marginBottom: '3rem' }}>
            <h2 style={{ color: '#ffffff', marginBottom: '1.5rem', borderBottom: '2px solid #667eea', paddingBottom: '0.5rem' }}>
              Cultural Significance
            </h2>
            <p style={{ lineHeight: '1.8', color: '#ffffff', fontSize: '1.1rem' }}>
              {instrument.culturalSignificance}
            </p>
          </section>

          {/* Back to Home Button */}
          <div style={{ textAlign: 'center', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #eee' }}>
            <button 
              onClick={() => navigate('/')} 
              className="btn btn-primary btn-large"
              style={{ marginRight: '1rem' }}
            >
              ← Back to Home
            </button>
            <button 
              onClick={() => navigate('/about')} 
              className="btn btn-secondary btn-large"
            >
              Learn More About Nepali Music
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer" style={{ marginTop: '4rem' }}>
        <div className="container">
          <p>&copy; 2025 EthnoArchive. Discover the beauty of Nepali music.</p>
        </div>
      </footer>
    </div>
  );
};

export default InstrumentDetailsPage;
