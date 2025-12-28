import React, { useState, useEffect, useRef } from 'react';
import styles from '@/styles/BuildingForBest.module.css';

const BuildingForBest = () => {
  const [counters, setCounters] = useState({
    employeeOwned: 0,
    projects: 0,
    years: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    // Employee Owned: 0 to 100 in 1000ms
    animateCounter('employeeOwned', 100, 1000);
    
    // Projects: 0 to 50 in 1500ms
    setTimeout(() => {
      animateCounter('projects', 50, 1500);
    }, 200);
    
    // Years: 0 to 20 in 1500ms
    setTimeout(() => {
      animateCounter('years', 20, 1500);
    }, 400);
  };

  const animateCounter = (key, target, duration) => {
    const startTime = Date.now();
    const startValue = 0;
    
    const updateCounter = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.round(startValue + (target - startValue) * easeOutQuart);
      
      setCounters(prev => ({
        ...prev,
        [key]: currentValue
      }));
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };
    
    requestAnimationFrame(updateCounter);
  };

  return (
    <section ref={sectionRef} className={`${styles.elementorSection} ${styles.elementorTopSection} ${styles.elementorSectionBoxed} ${styles.elementorSectionHeightDefault}`}>
      <div className={`${styles.elementorContainer} ${styles.elementorColumnGapNo}`}>
        {/* Left Column - Heading, Description and Buttons */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* Main Heading */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetHeading} ${styles.animated} ${styles.fadeIn}`}>
              <div className={styles.elementorWidgetContainer}>
                <h2 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  Building for the best.
                </h2>
              </div>
            </div>
            
            {/* Description Text */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>
                  To explore and go after new ways to build, we've gathered the people, innovations, and partnerships that can anticipate and overcome new challenges.
                </p>
              </div>
            </div>

            {/* Innovation Button */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetButton} ${styles.vamtamHasThemeWidgetStyles} ${styles.elementorAlignJustify} ${styles.vamtamBtnTextAlign} ${styles.vamtamHasUnderlineAnim}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`} href="#">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>Innovation</span>
                      </span>
                      <span className={styles.elementorButtonIcon}>
                        <i aria-hidden="true" className={`${styles.vamtamtheme} ${styles.vamtamThemeArrowRight}`}></i>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* A Strong Foundation Button */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetButton} ${styles.vamtamHasThemeWidgetStyles} ${styles.elementorAlignJustify} ${styles.vamtamBtnTextAlign} ${styles.vamtamHasUnderlineAnim}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`} href="#">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>A strong foundation</span>
                      </span>
                      <span className={styles.elementorButtonIcon}>
                        <i aria-hidden="true" className={`${styles.vamtamtheme} ${styles.vamtamThemeArrowRight}`}></i>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Middle Column - Empty (Hidden on tablet/mobile) */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn} ${styles.elementorHiddenTablet} ${styles.elementorHiddenMobile}`}>
          <div className={styles.elementorWidgetWrap}>
            {/* Empty - No content */}
          </div>
        </div>
        
        {/* Right Column - Statistics */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            {/* 100% Employee Owned Counter */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetCounter}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorCounter}>
                  <div className={styles.elementorCounterNumberWrapper}>
                    <span className={styles.elementorCounterNumberPrefix}></span>
                    <span className={styles.elementorCounterNumber} data-duration="1000" data-to-value="100" data-from-value="0" data-delimiter=",">
                      {counters.employeeOwned}
                    </span>
                    <span className={styles.elementorCounterNumberSuffix}>%</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Employee Owned Text */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>Employee Owned</p>
              </div>
            </div>
            
            {/* Divider */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetDividerViewLine} ${styles.elementorWidget} ${styles.elementorWidgetDivider}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorDivider}>
                  <span className={styles.elementorDividerSeparator}></span>
                </div>
              </div>
            </div>
            
            {/* 50 Projects Counter */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetCounter}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorCounter}>
                  <div className={styles.elementorCounterNumberWrapper}>
                    <span className={styles.elementorCounterNumberPrefix}></span>
                    <span className={styles.elementorCounterNumber} data-duration="1500" data-to-value="50" data-from-value="0" data-delimiter=",">
                      {counters.projects}
                    </span>
                    <span className={styles.elementorCounterNumberSuffix}></span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Projects Text */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>Project in various industries</p>
              </div>
            </div>
            
            {/* Divider */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetDividerViewLine} ${styles.elementorWidget} ${styles.elementorWidgetDivider}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorDivider}>
                  <span className={styles.elementorDividerSeparator}></span>
                </div>
              </div>
            </div>
            
            {/* 20 Years Counter */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetCounter}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorCounter}>
                  <div className={styles.elementorCounterNumberWrapper}>
                    <span className={styles.elementorCounterNumberPrefix}></span>
                    <span className={styles.elementorCounterNumber} data-duration="1500" data-to-value="20" data-from-value="0" data-delimiter=",">
                      {counters.years}
                    </span>
                    <span className={styles.elementorCounterNumberSuffix}></span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Years Text */}
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetTextEditor}`}>
              <div className={styles.elementorWidgetContainer}>
                <p>With nearly 20 years in business</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildingForBest;
