import React from 'react';
import styles from '@/styles/ConstructionServicesSection.module.css';

const ConstructionServicesSection = () => {
  return (
    <section className={styles.constructionServicesSection}>
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          {/* Left Column - Text Content */}
          <div className={styles.leftColumn}>
            <div className={styles.textContent}>
              <h2 className={styles.heading}>
                Delivering integrated construction services to build lasting success
              </h2>
              <p className={styles.description}>
                When you partner with Konstruktion, you not only get innovative solutions, you get our fully vested team and a commitment to doing things right. Our relentless focus on success leads to smarter more collaborative building practices.
              </p>
            </div>
          </div>
          
          {/* Right Column - Image */}
          <div className={styles.rightColumn}>
            <div className={styles.imageWrapper}>
              <img 
                src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/zane-lee-9cnzCy4YsNE-unsplash-963x1024.jpg"
                alt="Construction site with modern building and tower crane"
                className={styles.constructionImage}
                width="963"
                height="1024"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConstructionServicesSection;
