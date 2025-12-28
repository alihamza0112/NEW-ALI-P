import React from 'react';
import styles from '@/styles/AboutUs.module.css';

const AboutUs = () => {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        {/* Left Column - Headings */}
        <div className={styles.leftColumn}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* Icon Box Widget */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetIconBox} ${styles.elementorPositionRight} ${styles.slideInUp}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorIconBoxWrapper}>
                  <div className={styles.elementorIconBoxIcon}>
                    <span className={styles.elementorIcon}>
                      <i className={styles.vamtamThemeLineTitles}></i>
                    </span>
                  </div>
                  <div className={styles.elementorIconBoxContent}>
                    <span className={styles.elementorIconBoxTitle}>
                      <span>Who we are</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Heading Widget */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h1 className={styles.elementorHeadingTitle}>About us</h1>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Description */}
        <div className={styles.rightColumn}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* Text Editor Widget */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p style={{ color: '#000000', fontFamily: 'Roboto, sans-serif', fontSize: '14px', fontWeight: '200', lineHeight: '1.6', margin: '0 0 1em 0' }}>
                  From small renovations to complex billion dollar projects; from modular construction, to advanced digital technologies, to cutting-edge sustainability, Konstruktion has you covered.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
