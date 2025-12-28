import React, { useEffect, useRef } from 'react';
import styles from '@/styles/ServicePage.module.css';
import ConstructionServicesSection from '@/components/ConstructionServicesSection';
import VisionHeadingSection from '@/components/VisionHeadingSection';
import IndustryForwardSection from '@/components/IndustryForwardSection';
import ExploreSimilarProjectsSection from '@/components/ExploreSimilarProjectsSection';
import ProjectsGrid from '@/components/ProjectsGrid';
import ReadyToWorkSection from '@/components/ReadyToWorkSection';

const ServicePage = () => {
  const servicesTextRef = useRef(null);
  const orangeLineRef = useRef(null);
  const constructionRef = useRef(null);
  const descriptionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.animate);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Observe all animated elements
    const elements = [
      servicesTextRef.current,
      orangeLineRef.current,
      constructionRef.current,
      descriptionRef.current
    ].filter(Boolean);

    elements.forEach(element => observer.observe(element));

    return () => {
      elements.forEach(element => observer.unobserve(element));
    };
  }, []);

  return (
    <>
      <section className={styles.servicePageSection}>
        <div className={styles.container}>
          <div className={styles.serviceContent}>
            {/* Left Column - Services Header */}
            <div className={styles.leftColumn}>
              <div className={styles.serviceHeader}>
                {/* Services with Orange Line */}
                <div className={styles.servicesTitle}>
                  <span ref={servicesTextRef} className={styles.servicesText}>Services</span>
                  <div ref={orangeLineRef} className={styles.orangeLine}></div>
                </div>
                
                {/* Construction Heading */}
                <h1 ref={constructionRef} className={styles.constructionHeading}>Construction</h1>
              </div>
            </div>
            
            {/* Right Column - Description Text */}
            <div className={styles.rightColumn}>
              <div ref={descriptionRef} className={styles.descriptionText}>
                Our suite of integrated construction services ensure the highest degree of quality, safety, efficiency and innovation on your projects.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Background Image Section */}
      <section className={styles.backgroundImageSection}>
        <div className={styles.backgroundContainer}>
          {/* Background image is set via CSS */}
        </div>
      </section>

      {/* Construction Services Section */}
      <ConstructionServicesSection />

      {/* Vision Heading Section with Project Showcase */}
      <VisionHeadingSection />

      {/* Industry Forward Section */}
      <IndustryForwardSection />

      {/* Explore Similar Projects Section */}
      <ExploreSimilarProjectsSection />

      {/* Projects Grid Section */}
      <ProjectsGrid />

      {/* Ready To Work Section */}
      <ReadyToWorkSection />
    </>
  );
};

export default ServicePage;
