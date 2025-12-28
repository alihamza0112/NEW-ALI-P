import React from 'react';
import styles from '@/styles/VisionPage.module.css';
import IndustryForwardSection from '@/components/IndustryForwardSection';
import OurMission from '@/components/OurMission';
import LeadershipSection from './LeadershipSection';
import ReadyToWorkSection from './ReadyToWorkSection';

const VisionPage = () => {
  return (
    <div className={styles.pageWrapper}>
      {/* Vision Section */}
      <section className={styles.visionSection}>
        <div className={styles.container}>
          {/* Left Column */}
          <div className={styles.leftColumn}>
            {/* Icon Box */}
            <div className={`${styles.iconBoxWrapper} ${styles.slideInUp}`}>
              <div className={styles.iconBoxIcon}>
                <span className={styles.icon}></span>
              </div>
              <div className={styles.iconBoxContent}>
                <span className={styles.iconBoxTitle}>
                  <span>A bold direction</span>
                </span>
              </div>
            </div>

            {/* Vision Title */}
            <h1 className={`${styles.visionTitle} ${styles.fadeIn}`}>Vision</h1>
          </div>

          {/* Right Column */}
          <div className={styles.rightColumn}>
            <p>
              We believe that when caring, ambitious people come together, anything is possible. We stand up for and do what's right. We challenge conventions to drive meaningful, positive progress for our clients, our industry, and our communities. While we have distinct and diverse skills and perspectives, we're united in our endless quest to redefine what's possible.
            </p>
          </div>
        </div>
      </section>

      {/* Background Image Section */}
      <section className={styles.backgroundSection}>
        <div className={styles.motionEffectsContainer}>
          <div className={styles.motionEffectsLayer}></div>
        </div>
      </section>

      {/* Our Vision Statement Section */}
      <section className={styles.ourVisionSection}>
        <div className={styles.ourVisionContainer}>
          {/* Icon Box */}
          <div className={`${styles.iconBoxWrapper} ${styles.slideInUp}`}>
            <div className={styles.iconBoxIcon}>
              <span className={styles.icon}></span>
            </div>
            <div className={styles.iconBoxContent}>
              <span className={styles.iconBoxTitle}>
                <span>Our Vision</span>
              </span>
            </div>
          </div>

          {/* Vision Statement */}
          <h2 className={`${styles.visionStatement} ${styles.slideInUp}`}>
            To integrate the entire building lifecycle into a seamless platform to redefine how the world builds.
          </h2>
        </div>
      </section>

      {/* Industry Forward Section */}
      <IndustryForwardSection hideButton={true} />

      {/* Our Mission Section */}
      <OurMission />

      {/* Background Image Section */}
      <section className={styles.fullWidthImageSection}>
        <div className={styles.imageContainer}>
          <div className={styles.imageColumn}>
            <div className={styles.imageWrapper}></div>
          </div>
        </div>
      </section>
      <LeadershipSection/>
      <ReadyToWorkSection/>
    </div>
  );
};

export default VisionPage;