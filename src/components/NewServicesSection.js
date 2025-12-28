import React from 'react';
import styles from '@/styles/NewServicesSection.module.css';

const NewServicesSection = () => {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <div className={styles.servicesHeader}>
            <div className={styles.servicesTitle}>
              <div className={styles.iconBox}>
                <div className={styles.iconBoxIcon}>
                  <span className={styles.icon}>
                    <i className={styles.themeIcon}></i>
                  </span>
                </div>
                <div className={styles.iconBoxContent}>
                  <h5 className={styles.iconBoxTitle}>
                    <span>Services</span>
                  </h5>
                </div>
              </div>
            </div>
            <div className={styles.mainHeading}>
              <h2 className={styles.headingTitle}>
                Providing exceptional construction services and insight from the start.
              </h2>
            </div>
          </div>
        </div>
        
        <div className={styles.rightColumn}>
          <div className={styles.servicesList}>
            <div className={styles.serviceItem}>
              <h6 className={styles.serviceNumber}>01</h6>
              <div className={styles.serviceButton}>
                <a href="/services" className={styles.buttonLink}>
                  <span className={styles.buttonContent}>
                    <span className={styles.buttonIcon}>
                      <i className={styles.arrowIcon}></i>
                    </span>
                    <span className={styles.buttonText}>
                      <span className={styles.btnText}>Construction</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
            
            <div className={styles.divider}></div>
            
            <div className={styles.serviceItem}>
              <h6 className={styles.serviceNumber}>02</h6>
              <div className={styles.serviceButton}>
                <a href="/services" className={styles.buttonLink}>
                  <span className={styles.buttonContent}>
                    <span className={styles.buttonIcon}>
                      <i className={styles.arrowIcon}></i>
                    </span>
                    <span className={styles.buttonText}>
                      <span className={styles.btnText}>Pre-Construction</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
            
            <div className={styles.divider}></div>
            
            <div className={styles.serviceItem}>
              <h6 className={styles.serviceNumber}>03</h6>
              <div className={styles.serviceButton}>
                <a href="/work" className={styles.buttonLink}>
                  <span className={styles.buttonContent}>
                    <span className={styles.buttonIcon}>
                      <i className={styles.arrowIcon}></i>
                    </span>
                    <span className={styles.buttonText}>
                      <span className={styles.btnText}>Design - Build</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
            
            <div className={styles.divider}></div>
            
            <div className={styles.serviceItem}>
              <h6 className={styles.serviceNumber}>04</h6>
              <div className={styles.serviceButton}>
                <a href="/work" className={styles.buttonLink}>
                  <span className={styles.buttonContent}>
                    <span className={styles.buttonIcon}>
                      <i className={styles.arrowIcon}></i>
                    </span>
                    <span className={styles.buttonText}>
                      <span className={styles.btnText}>Lump-Sum Contracting</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>
            
            <div className={styles.divider}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewServicesSection;
