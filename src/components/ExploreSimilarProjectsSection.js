import React, { useState, useEffect, useRef } from 'react';
import styles from '@/styles/ExploreSimilarProjectsSection.module.css';

const ExploreSimilarProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className={`${styles.exploreSimilarProjectsSection} ${isVisible ? styles.visible : ''}`}
      aria-label="Explore Similar Projects Section"
    >
      <div className={styles.container}>
        <div className={styles.elementorWidgetWrap}>
          <div className={styles.elementorHeading}>
            <h2 className={styles.elementorHeadingTitle}>
              Explore Similar <br />
              Projects
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreSimilarProjectsSection;
