import React from 'react';
import styles from '@/styles/ImageSection.module.css';

const ImageSection = () => {
  return (
    <section className={`${styles.elementorSection} ${styles.elementorTopSection} ${styles.elementorElement} ${styles.elementorSectionFullWidth} ${styles.elementorSectionHeightMinHeight} ${styles.elementorSectionStretched} ${styles.elementorSectionHeightDefault} ${styles.elementorSectionItemsMiddle}`}>
      <div className={`${styles.elementorContainer} ${styles.elementorColumnGapDefault}`}>
        <div className={`${styles.elementorColumn} ${styles.elementorCol100} ${styles.elementorTopColumn} ${styles.elementorElement}`}>
          <div className={styles.elementorWidgetWrap}>
            {/* Content for this section would go here if any */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageSection;
