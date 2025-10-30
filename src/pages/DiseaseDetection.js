import React, { useState, useRef } from 'react';

const DiseaseDetection = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setError(null);
      setResult(null);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setError(null);
      setResult(null);
      
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const analyzeDisease = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await fetch('http://localhost:5000/detect-disease', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.message || 'Analysis failed');
      }
    } catch (err) {
      setError('Failed to connect to analysis service');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getDiseaseInfo = (diseaseName) => {
    const diseaseInfo = {
      'healthy': {
        description: 'Your plant appears to be healthy!',
        color: '#10b981',
        icon: '✅',
        recommendations: [
          'Continue current care routine',
          'Monitor for any changes',
          'Maintain proper watering schedule'
        ]
      },
      'bacterial_spot': {
        description: 'Bacterial spot detected on your plant',
        color: '#ef4444',
        icon: '🦠',
        recommendations: [
          'Remove affected leaves immediately',
          'Improve air circulation',
          'Avoid overhead watering',
          'Apply copper-based fungicide'
        ]
      },
      'early_blight': {
        description: 'Early blight disease detected',
        color: '#f59e0b',
        icon: '🍂',
        recommendations: [
          'Remove infected plant parts',
          'Improve drainage',
          'Apply fungicide treatment',
          'Space plants for better air flow'
        ]
      },
      'late_blight': {
        description: 'Late blight disease detected',
        color: '#dc2626',
        icon: '🌧️',
        recommendations: [
          'Immediate fungicide treatment required',
          'Remove all infected material',
          'Improve air circulation',
          'Consider resistant varieties'
        ]
      },
      'leaf_mold': {
        description: 'Leaf mold detected',
        color: '#7c3aed',
        icon: '🍄',
        recommendations: [
          'Reduce humidity levels',
          'Improve ventilation',
          'Remove affected leaves',
          'Apply appropriate fungicide'
        ]
      },
      'septoria_leaf_spot': {
        description: 'Septoria leaf spot detected',
        color: '#ea580c',
        icon: '🔍',
        recommendations: [
          'Remove infected leaves',
          'Avoid overhead watering',
          'Apply fungicide treatment',
          'Improve plant spacing'
        ]
      },
      'spider_mites': {
        description: 'Spider mite infestation detected',
        color: '#be185d',
        icon: '🕷️',
        recommendations: [
          'Increase humidity levels',
          'Spray with water to dislodge mites',
          'Apply insecticidal soap',
          'Introduce beneficial predators'
        ]
      },
      'target_spot': {
        description: 'Target spot disease detected',
        color: '#0891b2',
        icon: '🎯',
        recommendations: [
          'Remove infected plant material',
          'Improve air circulation',
          'Apply fungicide treatment',
          'Avoid overcrowding plants'
        ]
      },
      'mosaic_virus': {
        description: 'Mosaic virus detected',
        color: '#be123c',
        icon: '🦠',
        recommendations: [
          'Remove infected plants immediately',
          'Disinfect tools and containers',
          'Control aphid populations',
          'Use virus-free planting material'
        ]
      }
    };

    return diseaseInfo[diseaseName.toLowerCase()] || {
      description: `Disease detected: ${diseaseName}`,
      color: '#6b7280',
      icon: '❓',
      recommendations: [
        'Consult with a plant specialist',
        'Research specific treatment methods',
        'Monitor plant health closely'
      ]
    };
  };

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
        top: '5%',
        right: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 12s ease-in-out infinite reverse'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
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
            🍃 AI Plant Disease Detection
          </h1>
          <p style={{ 
            color: '#94a3b8', 
            fontSize: '18px',
            fontWeight: '500'
          }}>
            Upload a leaf image for instant AI-powered disease analysis
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', 
          gap: '32px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Upload Section */}
          <div className="card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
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
              📸 Upload Leaf Image
            </h2>

            {!preview ? (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                style={{
                  border: '2px dashed rgba(6, 182, 212, 0.3)',
                  borderRadius: '16px',
                  padding: '40px',
                  textAlign: 'center',
                  background: 'rgba(6, 182, 212, 0.05)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📁</div>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#f8fafc',
                  marginBottom: '8px'
                }}>
                  Drop your leaf image here
                </h3>
                <p style={{ 
                  color: '#94a3b8', 
                  fontSize: '14px',
                  marginBottom: '16px'
                }}>
                  or click to browse files
                </p>
                <button className="btn btn-primary" style={{ marginTop: '8px' }}>
                  Choose File
                </button>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  position: 'relative',
                  display: 'inline-block',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
                }}>
                  <img 
                    src={preview} 
                    alt="Selected leaf" 
                    style={{ 
                      maxWidth: '100%', 
                      maxHeight: '300px',
                      borderRadius: '12px'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {selectedFile?.name}
                  </div>
                </div>
                <div style={{ marginTop: '20px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <button 
                    onClick={analyzeDisease}
                    disabled={isAnalyzing}
                    className="btn btn-primary"
                    style={{ 
                      opacity: isAnalyzing ? 0.7 : 1,
                      cursor: isAnalyzing ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {isAnalyzing ? (
                      <>
                        <div style={{
                          width: '16px',
                          height: '16px',
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          borderTop: '2px solid white',
                          borderRadius: '50%',
                          animation: 'spin 1s linear infinite',
                          marginRight: '8px'
                        }} />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        🔍 Analyze Disease
                      </>
                    )}
                  </button>
                  <button 
                    onClick={resetAnalysis}
                    className="btn btn-secondary"
                  >
                    📁 Choose Different Image
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
          </div>

          {/* Results Section */}
          <div className="card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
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
              🧠 AI Analysis Results
            </h2>

            {error && (
              <div style={{
                padding: '16px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '12px',
                color: '#ef4444',
                marginBottom: '20px'
              }}>
                ❌ {error}
              </div>
            )}

            {result ? (
              <div>
                {result.success ? (
                  <div>
                    {(() => {
                      const diseaseInfo = getDiseaseInfo(result.disease);
                      return (
                        <div>
                          <div style={{
                            padding: '20px',
                            background: `linear-gradient(135deg, ${diseaseInfo.color}20, ${diseaseInfo.color}10)`,
                            border: `1px solid ${diseaseInfo.color}40`,
                            borderRadius: '16px',
                            marginBottom: '24px',
                            textAlign: 'center'
                          }}>
                            <div style={{ fontSize: '48px', marginBottom: '12px' }}>
                              {diseaseInfo.icon}
                            </div>
                            <h3 style={{ 
                              fontSize: '20px', 
                              fontWeight: '700', 
                              color: diseaseInfo.color,
                              marginBottom: '8px'
                            }}>
                              {result.disease.replace(/_/g, ' ').toUpperCase()}
                            </h3>
                            <p style={{ 
                              color: '#f8fafc', 
                              fontSize: '16px',
                              marginBottom: '12px'
                            }}>
                              {diseaseInfo.description}
                            </p>
                            <div style={{
                              display: 'inline-block',
                              background: diseaseInfo.color,
                              color: 'white',
                              padding: '6px 12px',
                              borderRadius: '20px',
                              fontSize: '14px',
                              fontWeight: '600'
                            }}>
                              Confidence: {(result.confidence * 100).toFixed(1)}%
                            </div>
                          </div>

                          <div>
                            <h4 style={{ 
                              fontSize: '18px', 
                              fontWeight: '600', 
                              color: '#f8fafc',
                              marginBottom: '16px'
                            }}>
                              💡 Treatment Recommendations
                            </h4>
                            <ul style={{ 
                              listStyle: 'none', 
                              padding: 0,
                              margin: 0
                            }}>
                              {diseaseInfo.recommendations.map((rec, index) => (
                                <li key={index} style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '12px',
                                  padding: '12px',
                                  background: 'rgba(255, 255, 255, 0.05)',
                                  borderRadius: '8px',
                                  marginBottom: '8px',
                                  border: '1px solid rgba(255, 255, 255, 0.1)'
                                }}>
                                  <span style={{ color: diseaseInfo.color, fontSize: '16px' }}>•</span>
                                  <span style={{ color: '#f8fafc', fontSize: '14px' }}>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  <div style={{
                    padding: '20px',
                    background: 'rgba(6, 182, 212, 0.1)',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '12px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
                    <h3 style={{ 
                      fontSize: '18px', 
                      fontWeight: '600', 
                      color: '#06b6d4',
                      marginBottom: '8px'
                    }}>
                      No Disease Detected
                    </h3>
                    <p style={{ color: '#94a3b8', fontSize: '14px' }}>
                      Your plant appears to be healthy!
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div style={{
                padding: '40px',
                textAlign: 'center',
                color: '#94a3b8'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                <p style={{ fontSize: '16px' }}>
                  Upload a leaf image to get AI-powered disease analysis
                </p>
              </div>
            )}
          </div>
        </div>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default DiseaseDetection;
