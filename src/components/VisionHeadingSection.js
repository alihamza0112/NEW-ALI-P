import React from 'react';
import styles from '@/styles/VisionHeadingSection.module.css';

const VisionHeadingSection = () => {
  return (
    <>
      <section className={styles.visionHeadingSection}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            {/* Left Column - Heading */}
            <div className={styles.leftColumn}>
              <div className={styles.headingWrapper}>
                <h3 className={styles.visionHeading}>
                  No matter the challenge, we build on what we know works and elevate your vision of success
                </h3>
              </div>
            </div>
            
            {/* Right Column - Empty */}
            <div className={styles.rightColumn}>
              {/* Empty column as per the HTML structure */}
            </div>
          </div>
        </div>
      </section>

      {/* Project Showcase Section */}
      <section className={styles.projectShowcaseSection}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            {/* Project Image */}
            <div className={styles.imageSection}>
              <div className={styles.imageWrapper}>
                <img 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/GettyImages-1003354536-1.jpg"
                  alt="Station Home project showcase"
                  className={styles.projectImage}
                  width="2504"
                  height="1278"
                />
              </div>
            </div>
            
            {/* Project Details */}
            <article className={styles.elementorPost}>
              <div className={styles.elementorPostMetaData}>
                <div className={styles.vamtamPostCategories}>
                  <a href="https://konstruktion.vamtam.com/category/projects/" rel="category tag">Projects</a>
                </div>
              </div>
              <div className={styles.elementorPostText}>
                <h3 className={styles.elementorPostTitle}>
                  <a href="https://konstruktion.vamtam.com/2022/10/31/station-home/" className="">
                    Station Home
                  </a>
                </h3>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export default VisionHeadingSection;

