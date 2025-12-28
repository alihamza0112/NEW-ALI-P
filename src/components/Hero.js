import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '@/styles/Hero.module.css';

const ContactSection = () => {
  return (
    <div className={styles.contactSection}>
      <div className={styles.elementorWidgetWrap}>
        {/* Heading */}
        <div className={styles.elementorElement}>
          <div className={styles.elementorWidgetContainer}>
            <h3 className={styles.elementorHeadingTitle}>
              <div className={styles.headingFirstLine}>Let's work</div>
              <div className={styles.headingSecondLine}>
                <span>together</span>
                <div className={styles.orangeLine}></div>
              </div>
            </h3>
          </div>
        </div>

        {/* Contact Button */}
        <div className={`${styles.elementorElement} ${styles.vamtamHasThemeWidgetStyles}`}>
          <div className={styles.elementorWidgetContainer}>
            <div className={styles.elementorButtonWrapper}>
              <Link href="/contact" className={styles.elementorButton}>
                <span className={styles.elementorButtonContentWrapper}>
                  <span className={styles.elementorButtonText}>
                    Contact us
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showText, setShowText] = useState(true);
  const texts = ['Innovate.', 'Succeed.'];
  
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setShowText(false); // Hide current text
        
        setTimeout(() => {
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
          setShowText(true); // Show new text
          setIsAnimating(false);
        }, 600); // Animation duration
      }
    }, 3000); // 3 second interval
    
    return () => clearInterval(interval);
  }, [currentTextIndex, isAnimating]);

  const renderAnimatedText = () => {
    if (!showText) return null;
    
    const currentWord = texts[currentTextIndex];
    const letters = currentWord.split('');
    
    return letters.map((letter, index) => (
      <span 
        key={`${currentTextIndex}-${index}`}
        className={`${styles.elementorHeadlineDynamicLetter} ${
          showText ? styles.elementorHeadlineAnimationIn : ''
        }`}
        style={{
          animationDelay: `${index * 0.1}s`
        }}
      >
        {letter}
      </span>
    ));
  };

  return (
    <section className={styles.hero}>
      {/* Background Image */}
      <div className={styles.backgroundImage}></div>
      
      {/* Dark Overlay */}
      <div className={styles.overlay}></div>
      
      {/* Left Side - Animated Headline */}
      <div className={styles.heroLeft}>
        <div className={`${styles.elementorHeadline} ${styles.elementorHeadlineAnimationTypeWave} ${styles.elementorHeadlineLetters}`}>
          <div className={styles.headlineWrapper}>
            {/* Build. Invest. - Static text */}
            <span className={`${styles.elementorHeadlinePlainText} ${styles.elementorHeadlineTextWrapper}`}>
              Build. Invest. <br />
            </span>
            
            {/* Dynamic Wrapper - Simplified Structure */}
            <span 
              className={`${styles.elementorHeadlineDynamicWrapper} ${styles.elementorHeadlineTextWrapper}`}
              style={{ width: '650px', minHeight: '90px' }}
            >
              <span 
                className={`${styles.elementorHeadlineDynamicText} ${styles.elementorHeadlineTextActive}`}
                style={{ 
                  opacity: showText ? 1 : 0,
                  transition: 'opacity 0.3s ease'
                }}
              >
                {renderAnimatedText()}
              </span>
            </span>
          </div>
        </div>

        {/* Learn More Button */}
        <div className={styles.buttonContainer}>
          <div className={styles.buttonWrapper}>
            <Link href="/vision" className={styles.elementorButton}>
              <span className={styles.buttonContentWrapper}>
                <span className={styles.buttonText}>
                  <span className={styles.btnText}>LEARN MORE</span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Right Side - Contact Section */}
      <div className={styles.heroRight}>
        <ContactSection />
      </div>
    </section>
  );
};

export default Hero;