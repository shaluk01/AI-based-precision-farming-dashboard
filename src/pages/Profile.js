import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [aiInsights, setAiInsights] = useState({
    farmingEfficiency: 94.2,
    aiAdoption: 87.5,
    sustainabilityScore: 91.8,
    innovationIndex: 89.3
  });
  
  const [profileData, setProfileData] = useState({
    name: 'Dr. Sarah Chen',
    email: 'sarah.chen@precisionfarming.ai',
    phone: '+1 (555) 987-6543',
    farmName: 'Quantum Agriculture Labs',
    location: 'Silicon Valley, CA',
    experience: '12 years',
    specialization: 'AI-Powered Precision Agriculture',
    bio: 'Leading researcher in AI-driven agriculture with expertise in machine learning, IoT integration, and sustainable farming practices. PhD in Agricultural Engineering from Stanford University.'
  });

  useEffect(() => {
    // Simulate AI insights updates
    const interval = setInterval(() => {
      setAiInsights(prev => ({
        farmingEfficiency: Math.max(85, Math.min(98, prev.farmingEfficiency + (Math.random() - 0.5) * 0.5)),
        aiAdoption: Math.max(80, Math.min(95, prev.aiAdoption + (Math.random() - 0.5) * 0.3)),
        sustainabilityScore: Math.max(85, Math.min(98, prev.sustainabilityScore + (Math.random() - 0.5) * 0.4)),
        innovationIndex: Math.max(80, Math.min(95, prev.innovationIndex + (Math.random() - 0.5) * 0.6))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
    console.log('Profile saved:', profileData);
  };

  const aiAchievements = [
    { title: 'AI Innovation Excellence', year: '2024', icon: '🤖', description: 'Leading AI implementation in precision agriculture' },
    { title: 'Machine Learning Pioneer', year: '2023', icon: '🧠', description: 'Developed advanced ML models for crop prediction' },
    { title: 'IoT Integration Master', year: '2022', icon: '📡', description: 'Connected 200+ sensors across farm operations' },
    { title: 'Sustainability AI Leader', year: '2021', icon: '🌱', description: 'AI-driven sustainable farming practices' },
    { title: 'Quantum Agriculture Award', year: '2020', icon: '⚛️', description: 'Revolutionary approach to precision farming' }
  ];

  const aiFarmStats = [
    { label: 'AI Models Deployed', value: '24', icon: '🤖', description: 'Active ML models' },
    { label: 'IoT Sensors', value: '156', icon: '📡', description: 'Connected devices' },
    { label: 'Data Points/Day', value: '2.4M', icon: '📊', description: 'Real-time analytics' },
    { label: 'AI Accuracy', value: '94.2%', icon: '🎯', description: 'Prediction accuracy' },
    { label: 'Cost Reduction', value: '28%', icon: '💰', description: 'AI optimization savings' },
    { label: 'Yield Increase', value: '35%', icon: '📈', description: 'AI-driven improvements' }
  ];

  const aiRecommendations = [
    {
      title: 'Optimize Neural Network Architecture',
      description: 'Upgrade to transformer-based models for better crop prediction accuracy',
      impact: 'High',
      potentialGain: '+5.2% accuracy',
      icon: '🧠'
    },
    {
      title: 'Expand IoT Sensor Network',
      description: 'Add 50 more sensors to improve data granularity and AI predictions',
      impact: 'Medium',
      potentialGain: '+12% data quality',
      icon: '📡'
    },
    {
      title: 'Implement Edge Computing',
      description: 'Deploy edge AI processing for real-time decision making',
      impact: 'High',
      potentialGain: '+40% response time',
      icon: '⚡'
    }
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
      padding: '20px 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '15%',
        width: '250px',
        height: '250px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 10s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '10%',
        width: '180px',
        height: '180px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 12s ease-in-out infinite reverse'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ 
            fontSize: '36px', 
            fontWeight: '800', 
            color: '#f8fafc',
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            AI Profile & Analytics
          </h1>
          <p style={{ 
            color: '#94a3b8', 
            fontSize: '18px',
            fontWeight: '500'
          }}>
            Advanced AI insights and machine learning performance metrics
          </p>
        </div>

        {/* AI Performance Metrics */}
        <div className="card" style={{ 
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '32px',
          marginBottom: '32px',
          backdropFilter: 'blur(20px)'
        }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: '700', 
            color: '#f8fafc',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            🧠 AI Performance Metrics
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '20px'
          }}>
            {[
              { label: 'Farming Efficiency', value: `${aiInsights.farmingEfficiency.toFixed(1)}%`, color: '#06b6d4', icon: '⚡' },
              { label: 'AI Adoption', value: `${aiInsights.aiAdoption.toFixed(1)}%`, color: '#3b82f6', icon: '🤖' },
              { label: 'Sustainability Score', value: `${aiInsights.sustainabilityScore.toFixed(1)}%`, color: '#10b981', icon: '🌱' },
              { label: 'Innovation Index', value: `${aiInsights.innovationIndex.toFixed(1)}%`, color: '#8b5cf6', icon: '💡' }
            ].map((metric, index) => (
              <div key={index} style={{ 
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '12px' }}>{metric.icon}</div>
                <div style={{ 
                  fontSize: '24px', 
                  fontWeight: '800', 
                  color: metric.color,
                  marginBottom: '8px'
                }}>
                  {metric.value}
                </div>
                <div style={{ 
                  fontSize: '14px', 
                  color: '#94a3b8',
                  fontWeight: '600'
                }}>
                  {metric.label}
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: `linear-gradient(90deg, ${metric.color}, transparent)`,
                  animation: 'pulse 2s infinite'
                }} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '24px'
        }}>
          {/* Profile Information */}
          <div className="card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
            backdropFilter: 'blur(20px)'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '28px'
            }}>
              <h2 style={{ 
                fontSize: '20px', 
                fontWeight: '700', 
                color: '#f8fafc'
              }}>
                Personal Information
              </h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn btn-secondary"
                style={{ fontSize: '14px', padding: '10px 20px' }}
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '20px',
              marginBottom: '28px'
            }}>
              <div style={{ 
                width: '100px', 
                height: '100px', 
                background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                color: 'white',
                border: '3px solid rgba(6, 182, 212, 0.3)',
                boxShadow: '0 8px 32px rgba(6, 182, 212, 0.3)'
              }}>
                👩‍💻
              </div>
              <div>
                <h3 style={{ 
                  fontSize: '20px', 
                  fontWeight: '700', 
                  color: '#f8fafc',
                  marginBottom: '6px'
                }}>
                  {profileData.name}
                </h3>
                <p style={{ 
                  color: '#06b6d4', 
                  fontSize: '16px',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  {profileData.specialization}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color: '#94a3b8'
                }}>
                  <span>🤖</span>
                  <span>AI Research Lead</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={handleChange}
                    className="form-input"
                  />
                ) : (
                  <p style={{ color: '#f8fafc', fontSize: '16px', fontWeight: '600' }}>{profileData.name}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                ) : (
                  <p style={{ color: '#f8fafc', fontSize: '16px', fontWeight: '600' }}>{profileData.email}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                ) : (
                  <p style={{ color: '#f8fafc', fontSize: '16px', fontWeight: '600' }}>{profileData.phone}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Organization</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="farmName"
                    value={profileData.farmName}
                    onChange={handleChange}
                    className="form-input"
                  />
                ) : (
                  <p style={{ color: '#f8fafc', fontSize: '16px', fontWeight: '600' }}>{profileData.farmName}</p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Location</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={profileData.location}
                    onChange={handleChange}
                    className="form-input"
                  />
                ) : (
                  <p style={{ color: '#f8fafc', fontSize: '16px', fontWeight: '600' }}>{profileData.location}</p>
                )}
              </div>

              {isEditing && (
                <button
                  onClick={handleSave}
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>

          {/* AI Farm Statistics */}
          <div className="card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
            backdropFilter: 'blur(20px)'
          }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: '700', 
              color: '#f8fafc',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              🤖 AI Farm Statistics
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {aiFarmStats.map((stat, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px',
                  padding: '16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{ 
                    fontSize: '24px',
                    background: 'rgba(6, 182, 212, 0.1)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(6, 182, 212, 0.3)'
                  }}>
                    {stat.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ 
                      fontSize: '14px', 
                      fontWeight: '600', 
                      color: '#f8fafc',
                      marginBottom: '4px'
                    }}>
                      {stat.label}
                    </p>
                    <p style={{ 
                      fontSize: '18px', 
                      fontWeight: '800',
                      color: '#06b6d4',
                      marginBottom: '2px'
                    }}>
                      {stat.value}
                    </p>
                    <p style={{ 
                      fontSize: '12px', 
                      color: '#94a3b8',
                      fontWeight: '500'
                    }}>
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Achievements */}
          <div className="card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
            backdropFilter: 'blur(20px)'
          }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: '700', 
              color: '#f8fafc',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              🏆 AI Achievements
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {aiAchievements.map((achievement, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px',
                  padding: '16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{ 
                    fontSize: '24px',
                    background: 'rgba(6, 182, 212, 0.1)',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid rgba(6, 182, 212, 0.3)'
                  }}>
                    {achievement.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ 
                      fontSize: '14px', 
                      fontWeight: '700', 
                      color: '#f8fafc',
                      marginBottom: '4px'
                    }}>
                      {achievement.title}
                    </p>
                    <p style={{ 
                      fontSize: '12px', 
                      color: '#06b6d4',
                      fontWeight: '600',
                      marginBottom: '4px'
                    }}>
                      {achievement.year}
                    </p>
                    <p style={{ 
                      fontSize: '12px', 
                      color: '#94a3b8',
                      lineHeight: '1.4'
                    }}>
                      {achievement.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
            backdropFilter: 'blur(20px)'
          }}>
            <h2 style={{ 
              fontSize: '20px', 
              fontWeight: '700', 
              color: '#f8fafc',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              💡 AI Recommendations
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {aiRecommendations.map((rec, index) => (
                <div key={index} style={{ 
                  padding: '20px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ fontSize: '20px' }}>{rec.icon}</div>
                    <h3 style={{ 
                      fontSize: '16px', 
                      fontWeight: '700', 
                      color: '#f8fafc'
                    }}>
                      {rec.title}
                    </h3>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      background: rec.impact === 'High' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                      color: rec.impact === 'High' ? '#f59e0b' : '#3b82f6',
                      border: `1px solid ${rec.impact === 'High' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(59, 130, 246, 0.3)'}`
                    }}>
                      {rec.impact}
                    </span>
                  </div>
                  <p style={{ 
                    fontSize: '14px', 
                    color: '#94a3b8',
                    marginBottom: '12px',
                    lineHeight: '1.5'
                  }}>
                    {rec.description}
                  </p>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center'
                  }}>
                    <span style={{ 
                      fontSize: '14px', 
                      fontWeight: '600', 
                      color: '#10b981'
                    }}>
                      🚀 {rec.potentialGain}
                    </span>
                    <button style={{
                      padding: '8px 16px',
                      background: 'rgba(6, 182, 212, 0.1)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '8px',
                      color: '#06b6d4',
                      fontSize: '12px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}>
                      Implement
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </div>
    </div>
  );
};

export default Profile;

