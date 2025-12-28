import React from 'react';
import styles from '@/styles/BackgroundImageSection.module.css';

const BackgroundImageSection = () => {
  return (
    <section className={styles.backgroundSection}>
      {/* Motion Effects Layer */}
      <div className={styles.elementorMotionEffectsLayer}></div>
      
      {/* Text Overlay */}
      <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetHeading} ${styles.animated} ${styles.fadeIn}`}>
        <div className={styles.elementorWidgetContainer}>
          <p className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
            We redefine<br />what's possible
          </p>
        </div>
      </div>
    </section>
  );
};

export default BackgroundImageSection;
