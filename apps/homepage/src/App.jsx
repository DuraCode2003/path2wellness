import Navbar from './components/Navbar';

function App() {
  return (
    <div style={{minHeight: '100vh', backgroundColor: '#f9fafb'}}>
      {/* Simple test navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: '1rem 2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        zIndex: 50
      }}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h1 style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937'}}>
            Path2Wellness
          </h1>
          <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
            <button style={{
              backgroundColor: 'transparent',
              color: '#667eea',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              border: '2px solid #667eea',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#667eea';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#667eea';
            }}
            onClick={() => {
              // Navigate to profile management login page
              window.location.href = 'http://localhost:3004/login';
            }}>
              Login
            </button>
            <button style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0px)';
              e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
            }}
            onClick={() => {
              // Navigate to profile management login page
              window.open('http://localhost:3000/login', '_blank');
            }}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{maxWidth: '800px'}}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            Smart Healthcare for Pregnancy & ENT Care
          </h1>
          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2rem',
            opacity: 0.9,
            lineHeight: '1.6'
          }}>
            Advanced AI-powered healthcare system providing personalized care plans, 24/7 chatbot support, 
            and secure patient data management for pregnancy and ENT patients.
          </p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button style={{
              backgroundColor: 'white',
              color: '#667eea',
              padding: '1rem 2rem',
              borderRadius: '9999px',
              border: 'none',
              fontWeight: '600',
              fontSize: '1.1rem',
              cursor: 'pointer'
            }}
            onClick={() => {
              // Navigate to profile management login page
              window.open('http://localhost:3000/login', '_blank');
            }}>
              Get Started Today
            </button>
            <button style={{
              backgroundColor: 'transparent',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '9999px',
              border: '2px solid white',
              fontWeight: '600',
              fontSize: '1.1rem',
              cursor: 'pointer'
            }}
            onClick={() => {
              // Navigate to profile management login page
              window.open('http://localhost:3000/login', '_blank');
            }}>
              For Healthcare Providers
            </button>
          </div>
          
          {/* Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            marginTop: '3rem',
            flexWrap: 'wrap'
          }}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2rem', fontWeight: 'bold'}}>5K+</div>
              <div style={{opacity: 0.8}}>Patients Served</div>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2rem', fontWeight: 'bold'}}>24/7</div>
              <div style={{opacity: 0.8}}>AI Chatbot</div>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2rem', fontWeight: 'bold'}}>98%</div>
              <div style={{opacity: 0.8}}>Data Security</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{
        padding: '5rem 2rem',
        backgroundColor: '#f9fafb',
        textAlign: 'center'
      }}>
        <div style={{maxWidth: '1200px', margin: '0 auto'}}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '1rem'
          }}>
            Smart Healthcare System for Specialized Care
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#6b7280',
            maxWidth: '800px',
            margin: '0 auto 3rem'
          }}>
            Path2Wellness is an advanced AI-powered healthcare system designed specifically for 
            pregnancy and ENT patient care. Our platform provides personalized care plans, 24/7 AI chatbot support, 
            and secure patient data management, bridging the gap between patients, doctors, and hospitals.
          </p>
          
          {/* Features Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginTop: '3rem'
          }}>
            {[
              {title: 'AI-Powered Care', desc: 'Advanced AI algorithms provide personalized care plans for pregnancy and ENT patients.'},
              {title: '24/7 Chatbot Support', desc: 'Intelligent chatbot available round-the-clock to answer patient queries and provide guidance.'},
              {title: 'Doctor-Patient Bridge', desc: 'Seamless connection between patients, healthcare providers, and hospitals for coordinated care.'},
              {title: 'Secure Data Management', desc: 'Enterprise-grade security ensuring patient data privacy and compliance with healthcare standards.'}
            ].map((feature, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                textAlign: 'left'
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '0.5rem'
                }}>
                  {feature.title}
                </h3>
                <p style={{color: '#6b7280', lineHeight: '1.6'}}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
