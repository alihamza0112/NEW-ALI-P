import React from 'react';
import styles from '@/styles/ProjectsSection.module.css';

const ProjectsSection = () => {
  return (
    <section className={styles.projectsSection}>
      <div className={styles.elementorWidgetWrap}>
        <div className={styles.elementorElement}>
          <div className={styles.elementorWidgetContainer}>
            {/* Projects Title with Orange Line - slideInUp animation */}
            <div className={`${styles.projectsTitleContainer} ${styles.animated} ${styles.slideInUp}`}>
              <h3 className={styles.projectsTitle}>Projects</h3>
              <div className={styles.orangeLine}></div>
            </div>
            
            {/* Main Text Content - fadeIn animation with 500ms delay */}
            <div className={`${styles.mainTextContainer} ${styles.animated} ${styles.fadeIn}`}>
              <p className={styles.mainText}>
                Delevering our clients more 
                <br />
                projects clarity, greater  insight,
                <br />
                and less chaos.
              </p>
            </div>
            
            {/* View All Projects Button - with underline animation */}
            <div className={styles.buttonContainer}>
              <button className={styles.viewProjectsButton}>
                View all projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;