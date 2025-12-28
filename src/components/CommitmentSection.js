import React from 'react';
import styles from '@/styles/CommitmentSection.module.css';

const CommitmentSection = () => {
  return (
    <section className={styles.commitmentSection}>
      <div className={styles.container}>
        {/* Integrated Layout - Matching Original Image */}
        <div className={styles.widgetWrap}>
          {/* OUR IMPACT + Commitment Combined */}
          <div className={`${styles.combinedSection} ${styles.slideInUp}`}>
            {/* Left Side - Our Commitment To Community + Heading */}
            <div className={`${styles.leftContent} ${styles.slideInUp}`}>
              <div className={styles.impactTitle}>
                <span>Our Commitment To Community</span>
                <div className={styles.orangeLine}></div>
              </div>
              <h3 className={styles.commitmentHeading}>
                We are committed to New York City
              </h3>
            </div>
            
            {/* Right Side - Descriptive Text */}
            <div className={`${styles.rightContent} ${styles.slideInUp}`}>
              <p>
                <span style={{fontWeight: 400}}>
                  We believe in contributing to the greater good and encourage our team to explore opportunities to contribute to, participate in, and partner with organizations that embrace education, empathy, and enterprise. As a certified Women Business Enterprise (WBE), we support diversity and inclusion within the construction industry and strongly advocate for the continued betterment and openness of the industry.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Image Section - Added below Commitment Section */}
      <section className={styles.backgroundImageSection}>
        <div className={styles.backgroundContainer}>
          <div className={styles.backgroundWrapper}>
            {/* This section is intentionally empty as per the original HTML */}
            {/* It serves as a visual break with background image */}
          </div>
        </div>
      </section>
    </section>
  );
};

export default CommitmentSection;
