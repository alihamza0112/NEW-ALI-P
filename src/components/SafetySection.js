import React from 'react';
import styles from '@/styles/SafetySection.module.css';

const SafetySection = () => {
  return (
    <section className={`${styles.elementorSection} ${styles.elementorTopSection} ${styles.elementorSectionBoxed} ${styles.elementorSectionHeightDefault}`}>
      <div className={`${styles.elementorContainer} ${styles.elementorColumnGapNo}`}>
        
        {/* Left Column - Images */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol50} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* First Image - Right aligned */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetImage}`}>
              <div className={styles.elementorWidgetContainer}>
                <img 
                  loading="lazy" 
                  decoding="async" 
                  width="524" 
                  height="760" 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/GettyImages-523287356.jpg" 
                  className="attachment-full size-full wp-image-2130" 
                  alt="Construction worker in tunnel"
                />
              </div>
            </div>
            
            {/* Second Image - Overlapping, left aligned with motion effects */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetImage} ${styles.elementorMotionEffectsParent}`}>
              <div className={`${styles.elementorWidgetContainer} ${styles.elementorMotionEffectsElement}`}>
                <img 
                  loading="lazy" 
                  decoding="async" 
                  width="560" 
                  height="560" 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/GettyImages-1334043783.jpg" 
                  className="attachment-full size-full wp-image-2044" 
                  alt="Construction workers high-fiving"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Text Content */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol50} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            
            {/* Icon Box with "Safety" */}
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
                      <span>Safety</span>
                      <span className={styles.orangeLine}></span>
                    </h5>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Heading */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetHeading} ${styles.animated} ${styles.fadeIn}`}>
              <div className={styles.elementorWidgetContainer}>
                <h2 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  We watch out for<br />
                  each other.
                </h2>
              </div>
            </div>
            
            {/* Description Text */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                We want every employee and trade partner to feel that they are part of a common good and cohesive team. We help our teams form stronger relationships with trade partners by emphasizing people and teamwork over processes and checklists.
              </div>
            </div>
            
            {/* First Button - Learn More */}
            <div className={`${styles.vamtamHasThemeWidgetStyles} ${styles.elementorElement} ${styles.elementorAlignLeft} ${styles.elementorWidgetWidthAuto} ${styles.vamtamHasUnderlineAnim} ${styles.elementorWidget} ${styles.elementorWidgetButton}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`} href="/vision">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>Learn more</span>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Second Button - Careers at Konstruktion */}
            <div className={`${styles.vamtamHasThemeWidgetStyles} ${styles.elementorElement} ${styles.elementorAlignLeft} ${styles.elementorWidgetWidthAuto} ${styles.vamtamHasUnderlineAnim} ${styles.elementorWidget} ${styles.elementorWidgetButton}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`} href="/services">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>Careers at Konstruktion</span>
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

export default SafetySection;
