import React from 'react';
import styles from '@/styles/OurWay.module.css';

const OurWay = () => {
  return (
    <section className={`${styles.elementorSection} ${styles.elementorTopSection} ${styles.elementorSectionBoxed} ${styles.elementorSectionHeightDefault}`}>
      <div className={`${styles.elementorContainer} ${styles.elementorColumnGapNo}`}>
        {/* Left Column - Images */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol50} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* Background Image - Wind turbine field */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetImage}`}>
              <div className={styles.elementorWidgetContainer}>
                <img 
                  loading="lazy" 
                  decoding="async" 
                  width="609" 
                  height="880" 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/GettyImages-1324029466.jpg" 
                  className="attachment-full size-full wp-image-2023" 
                  alt="Wind turbine and agricultural field"
                  style={{ 
                    display: 'block', 
                    marginLeft: 'auto', 
                    width: '262px',
                    position: 'relative',
                    zIndex: 1
                  }}
                />
              </div>
            </div>
            
            {/* Foreground Image - Wooden interior overlapping at bottom */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetImage} ${styles.elementorMotionEffectsParent}`}>
              <div className={`${styles.elementorWidgetContainer} ${styles.elementorMotionEffectsElement}`}>
                <img 
                  loading="lazy" 
                  decoding="async" 
                  width="558" 
                  height="562" 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/GettyImages-1163679905-1.jpg" 
                  className="attachment-full size-full wp-image-3300" 
                  alt="Modern wooden architectural interior"
                  style={{ 
                    display: 'block', 
                    marginRight: '10px', 
                    width: '280px', 
                    marginTop: '-10px',
                    position: 'absolute',
                    bottom: '-20px',
                    left: '-40px',
                    zIndex: 2
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Text Content */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol50} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* Icon Box with "Our way" */}
            <div className={`${styles.elementorElement} ${styles.elementorPositionRight} ${styles.elementorWidgetWidthAuto} ${styles.elementorMobilePositionRight} ${styles.elementorViewDefault} ${styles.elementorWidget} ${styles.elementorWidgetIconBox} ${styles.animated} ${styles.slideInUp}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorIconBoxWrapper}>
                  <div className={styles.elementorIconBoxIcon}>
                    <span className={styles.elementorIcon}>
                      <i aria-hidden="true" className="vamtamtheme- vamtam-theme-line-titles">━</i>
                    </span>
                  </div>
                  <div className={styles.elementorIconBoxContent}>
                    <h5 className={styles.elementorIconBoxTitle}>
                      <span>Our way</span>
                    </h5>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Heading */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetHeading} ${styles.animated} ${styles.fadeIn}`}>
              <div className={styles.elementorWidgetContainer}>
                <h2 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  Sustainability
                </h2>
              </div>
            </div>
            
            {/* Description Text */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>
                  Our Sustainable Construction Advisors (SCAs) provide sustainable construction expertise to our buildings, civil and industrial project teams. The SCAs work collaboratively with clients to develop cost-effective strategies to reduce the overall environmental impact of their projects.
                </p>
              </div>
            </div>
            
            {/* Learn More Button */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetButton} ${styles.vamtamHasThemeWidgetStyles} ${styles.vamtamHasUnderlineAnim}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`} href="/vision">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>LEARN MORE</span>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWay;
