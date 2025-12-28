// components/ColorSidebar.js
import { useState, useEffect } from 'react';
import styles from '@/styles/Header.module.css';

const ColorSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeColors, setActiveColors] = useState({
    primary: '#2563eb',
    secondary: '#7c3aed', 
    accent: '#f59e0b',
    neutral: '#ffffff',
    status: '#10b981'
  });

  // ALL Color options from your global CSS file
  const colorOptions = {
    primary: [
      { name: 'Primary Blue', color: '#2563eb' },
      { name: 'Primary Light', color: '#3b82f6' },
      { name: 'Primary Dark', color: '#1d4ed8' },
      { name: 'Red', color: '#ef4444' },
      { name: 'Green Success', color: '#10b981' },
      { name: 'Purple', color: '#8b5cf6' },
      { name: 'Orange', color: '#f59e0b' },
      { name: 'Cyan Info', color: '#3b82f6' },
      { name: 'Pink', color: '#ec4899' },
      { name: 'Indigo', color: '#6366f1' },
      { name: 'Teal', color: '#06b6d4' },
      { name: 'Emerald', color: '#10b981' }
    ],
    secondary: [
      { name: 'Secondary Purple', color: '#7c3aed' },
      { name: 'Secondary Light', color: '#8b5cf6' },
      { name: 'Secondary Dark', color: '#6d28d9' },
      { name: 'Gray 400', color: '#64748b' },
      { name: 'Gray 500', color: '#475569' },
      { name: 'Gray 600', color: '#334155' },
      { name: 'Gray 700', color: '#1e293b' },
      { name: 'Gray 800', color: '#0f172a' },
      { name: 'Slate', color: '#475569' },
      { name: 'Emerald Dark', color: '#059669' },
      { name: 'Blue Gray', color: '#374151' },
      { name: 'Rose', color: '#e11d48' }
    ],
    accent: [
      { name: 'Accent Orange', color: '#f59e0b' },
      { name: 'Accent Light', color: '#fbbf24' },
      { name: 'Accent Dark', color: '#d97706' },
      { name: 'Yellow Warning', color: '#eab308' },
      { name: 'Lime', color: '#84cc16' },
      { name: 'Pink', color: '#ec4899' },
      { name: 'Cyan', color: '#06b6d4' },
      { name: 'Red Error', color: '#ef4444' },
      { name: 'Green Success', color: '#10b981' },
      { name: 'Blue Info', color: '#3b82f6' },
      { name: 'Amber', color: '#f59e0b' },
      { name: 'Emerald', color: '#10b981' }
    ],
    neutral: [
      { name: 'White', color: '#ffffff' },
      { name: 'Light', color: '#f8fafc' },
      { name: 'Gray 50', color: '#f1f5f9' },
      { name: 'Gray 100', color: '#e2e8f0' },
      { name: 'Gray 200', color: '#cbd5e1' },
      { name: 'Gray 300', color: '#94a3b8' },
      { name: 'Gray 400', color: '#64748b' },
      { name: 'Gray 500', color: '#475569' },
      { name: 'Gray 600', color: '#334155' },
      { name: 'Gray 700', color: '#1e293b' },
      { name: 'Gray 800', color: '#0f172a' },
      { name: 'Black', color: '#000000' }
    ],
    status: [
      { name: 'Success', color: '#10b981' },
      { name: 'Success Light', color: '#34d399' },
      { name: 'Success Dark', color: '#059669' },
      { name: 'Warning', color: '#f59e0b' },
      { name: 'Warning Light', color: '#fbbf24' },
      { name: 'Warning Dark', color: '#d97706' },
      { name: 'Error', color: '#ef4444' },
      { name: 'Error Light', color: '#f87171' },
      { name: 'Error Dark', color: '#dc2626' },
      { name: 'Info', color: '#3b82f6' },
      { name: 'Info Light', color: '#60a5fa' },
      { name: 'Info Dark', color: '#2563eb' }
    ]
  };

  // Function to change color - PROPER CSS VARIABLE NAMES
  const changeColor = (colorType, colorValue) => {
    const root = document.documentElement;
    
    switch(colorType) {
      case 'primary':
        // Update all primary related variables
        root.style.setProperty('--color-primary', colorValue);
        root.style.setProperty('--color-primary-light', adjustColor(colorValue, 20));
        root.style.setProperty('--color-primary-dark', adjustColor(colorValue, -20));
        root.style.setProperty('--color-border-accent', colorValue);
        root.style.setProperty('--color-info', colorValue);
        root.style.setProperty('--color-info-dark', adjustColor(colorValue, -10));
        break;
      case 'secondary':
        // Update all secondary related variables
        root.style.setProperty('--color-secondary', colorValue);
        root.style.setProperty('--color-secondary-light', adjustColor(colorValue, 20));
        root.style.setProperty('--color-secondary-dark', adjustColor(colorValue, -20));
        root.style.setProperty('--color-text-secondary', colorValue);
        break;
      case 'accent':
        // Update all accent related variables
        root.style.setProperty('--color-accent', colorValue);
        root.style.setProperty('--color-accent-light', adjustColor(colorValue, 20));
        root.style.setProperty('--color-accent-dark', adjustColor(colorValue, -20));
        root.style.setProperty('--color-warning', colorValue);
        root.style.setProperty('--color-warning-light', adjustColor(colorValue, 20));
        root.style.setProperty('--color-warning-dark', adjustColor(colorValue, -20));
        break;
      case 'neutral':
        // Update neutral colors
        if (colorValue === '#ffffff' || colorValue === '#f8fafc') {
          root.style.setProperty('--color-bg-primary', colorValue);
          root.style.setProperty('--color-white', colorValue);
        } else {
          root.style.setProperty('--color-text-primary', colorValue);
        }
        break;
      case 'status':
        // Update status colors based on color
        if (colorValue.includes('10b981') || colorValue.includes('34d399') || colorValue.includes('059669')) {
          root.style.setProperty('--color-success', colorValue);
        } else if (colorValue.includes('ef4444') || colorValue.includes('f87171') || colorValue.includes('dc2626')) {
          root.style.setProperty('--color-error', colorValue);
        } else if (colorValue.includes('f59e0b') || colorValue.includes('fbbf24') || colorValue.includes('d97706')) {
          root.style.setProperty('--color-warning', colorValue);
        } else {
          root.style.setProperty('--color-info', colorValue);
        }
        break;
    }

    setActiveColors(prev => ({
      ...prev,
      [colorType]: colorValue
    }));
  };

  // Helper function to adjust color brightness
  const adjustColor = (color, amount) => {
    const usePound = color[0] === '#';
    const col = usePound ? color.slice(1) : color;
    const num = parseInt(col, 16);
    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00FF) + amount;
    let b = (num & 0x0000FF) + amount;
    r = r > 255 ? 255 : r < 0 ? 0 : r;
    g = g > 255 ? 255 : g < 0 ? 0 : g;
    b = b > 255 ? 255 : b < 0 ? 0 : b;
    return (usePound ? '#' : '') + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
  };

  return (
    <>
      {/* HEADER ICON - Small Theme Icon */}
                    <div 
         className={styles.colorSidebarIcon}
         onClick={() => {
           // Check if we're on mobile
           if (window.innerWidth <= 768) {
             setIsMobileMenuOpen(!isMobileMenuOpen);
           } else {
             setIsOpen(true);
           }
         }}
         onTouchStart={(e) => {
           // Prevent any color changes on mobile touch
           if (window.innerWidth <= 768) {
             e.preventDefault();
             e.target.style.WebkitTapHighlightColor = 'transparent';
             e.target.style.tapHighlightColor = 'transparent';
           }
         }}
         onTouchEnd={(e) => {
           // Ensure no color changes on mobile
           if (window.innerWidth <= 768) {
             e.target.style.WebkitTapHighlightColor = 'transparent';
             e.target.style.tapHighlightColor = 'transparent';
           }
         }}
         onMouseOver={(e) => {
           // Only apply hover effects on desktop
           if (window.innerWidth > 768) {
           e.target.style.transform = 'scale(1.1)';
           e.target.style.background = 'var(--color-primary-dark)';
           }
         }}
         onMouseOut={(e) => {
           // Only apply hover effects on desktop
           if (window.innerWidth > 768) {
           e.target.style.transform = 'scale(1)';
           e.target.style.background = 'var(--color-primary)';
           }
         }}
       >
         {/* Desktop: Show palette icon */}
         <span className={styles.desktopIcon}>🎨</span>
         
         {/* Mobile: Show menu drawer icon */}
         <div className={styles.mobileIcon}>
           <div></div>
           <div></div>
         </div>
       </div>

      {/* OVERLAY */}
      {isOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 9998,
            animation: 'fadeIn 0.3s ease'
          }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* MOBILE NAVIGATION MENU */}
      {isMobileMenuOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 80,
            left: 0,
            right: 0,
            background: 'white',
            zIndex: 9999,
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            animation: 'slideDown 0.3s ease'
          }}
        >
          <nav style={{ padding: '10px' }}>
            <ul style={{ 
              listStyle: 'none', 
              margin: 0, 
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '7px'
            }}>
              <li>
                <a href="/" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#000',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  padding: '8px 0',
                  transition: 'color 0.2s ease',
                  WebkitTapHighlightColor: 'transparent'
                }}
                onMouseOver={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onMouseOut={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                onTouchStart={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onTouchEnd={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                >
                  HOME
                  <span style={{ fontSize: '10px',marginRight:'290px' }}>▼</span>
                </a>
              </li>
              <li>
                <a href="/about" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#000',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  padding: '8px 0',
                  transition: 'color 0.2s ease',
                  WebkitTapHighlightColor: 'transparent'
                }}
                onMouseOver={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onMouseOut={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                onTouchStart={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onTouchEnd={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                >
                  ABOUT US
                  <span style={{ fontSize: '10px',marginRight:'260px' }}>▼</span>
                </a>
              </li>
              <li>
                <a href="/services" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#000',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  padding: '8px 0',
                  transition: 'color 0.2s ease',
                  WebkitTapHighlightColor: 'transparent'
                }}
                onMouseOver={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onMouseOut={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                onTouchStart={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onTouchEnd={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                >
                  SERVICES
                  <span style={{ fontSize: '10px',marginRight:'260px' }}>▼</span>
                </a>
              </li>
              <li>
                <a href="/work" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#000',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  padding: '8px 0',
                  transition: 'color 0.2s ease',
                  WebkitTapHighlightColor: 'transparent'
                }}
                onMouseOver={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onMouseOut={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                onTouchStart={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onTouchEnd={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                >
                  WORK
                  <span style={{ fontSize: '10px',marginRight:'280px' }}>▼</span>
                </a>
              </li>
              <li>
                <a href="/news" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#000',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  padding: '8px 0',
                  transition: 'color 0.2s ease',
                  WebkitTapHighlightColor: 'transparent'
                }}
                onMouseOver={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onMouseOut={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                onTouchStart={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#333333';
                  }
                }}
                onTouchEnd={(e) => {
                  if (window.innerWidth <= 768) {
                    e.target.style.color = '#000';
                  }
                }}
                >
                  NEWS
                  <span style={{ fontSize: '10px',marginRight:'280px' }}>▼</span>

                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}

      {/* SIDEBAR */}
      {isOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            height: '100vh',
            width: '350px',
            background: 'white',
            boxShadow: '-5px 0 20px rgba(0,0,0,0.2)',
            zIndex: 9999,
            overflowY: 'auto',
            animation: 'slideInFromRight 0.3s ease',
            padding: '20px'
          }}
        >

          {/* Header */}
          <div style={{ marginBottom: '30px', textAlign: 'center' }}>
            <h2 style={{ 
              color: 'var(--color-primary)',
              fontSize: '24px',
              fontWeight: 'bold',
              margin: '0 0 10px 0'
            }}>
              🎨 Theme Colors
            </h2>
            <p style={{ 
              color: 'var(--color-gray-600)',
              fontSize: '14px',
              margin: 0
            }}>
              Click any color to change your website theme
            </p>
          </div>

          {/* Primary Colors */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: 'var(--color-gray-700)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '15px'
            }}>
              Primary Colors
            </h3>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px'
            }}>
              {colorOptions.primary.map((option, index) => (
                <div
                  key={index}
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: option.color,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: activeColors.primary === option.color ? '3px solid #000' : '2px solid #ddd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => changeColor('primary', option.color)}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                  title={option.name}
                >
                  {activeColors.primary === option.color && (
                    <span style={{ color: 'white', fontSize: '20px' }}>✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Colors */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: 'var(--color-gray-700)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '15px'
            }}>
              Secondary Colors
            </h3>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px'
            }}>
              {colorOptions.secondary.map((option, index) => (
                <div
                  key={index}
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: option.color,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: activeColors.secondary === option.color ? '3px solid #000' : '2px solid #ddd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => changeColor('secondary', option.color)}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                  title={option.name}
                >
                  {activeColors.secondary === option.color && (
                    <span style={{ color: 'white', fontSize: '20px' }}>✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Neutral Colors */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: 'var(--color-gray-700)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '15px'
            }}>
              Neutral Colors
            </h3>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px'
            }}>
              {colorOptions.neutral.map((option, index) => (
                <div
                  key={index}
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: option.color,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: activeColors.neutral === option.color ? '3px solid #000' : '2px solid #ddd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => changeColor('neutral', option.color)}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                  title={option.name}
                >
                  {activeColors.neutral === option.color && (
                    <span style={{ color: option.color === '#ffffff' ? '#000' : 'white', fontSize: '20px' }}>✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Accent Colors */}
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              color: 'var(--color-gray-700)',
              fontSize: '16px',
              fontWeight: '600',
              marginBottom: '15px'
            }}>
              Accent Colors
            </h3>
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px'
            }}>
              {colorOptions.accent.map((option, index) => (
                <div
                  key={index}
                  style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: option.color,
                    borderRadius: '10px',
                    cursor: 'pointer',
                    border: activeColors.accent === option.color ? '3px solid #000' : '2px solid #ddd',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => changeColor('accent', option.color)}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                  }}
                  title={option.name}
                >
                  {activeColors.accent === option.color && (
                    <span style={{ color: 'white', fontSize: '20px' }}>✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <div style={{ marginTop: '30px' }}>
            <button
              onClick={() => {
                changeColor('primary', '#2563eb');
                changeColor('secondary', '#7c3aed');
                changeColor('accent', '#ff6b35');
                changeColor('neutral', '#ffffff');
                changeColor('status', '#10b981');
              }}
              style={{
                width: '100%',
                padding: '12px',
                background: 'var(--color-gray-200)',
                color: 'var(--color-gray-700)',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '500',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.background = 'var(--color-gray-300)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'var(--color-gray-200)';
              }}
            >
              🔄 Reset to Default
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideInFromRight {
          from { 
            transform: translateX(100%);
            opacity: 0;
          }
          to { 
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideDown {
          from { 
            transform: translateY(-100%);
            opacity: 0;
          }
          to { 
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default ColorSidebar;