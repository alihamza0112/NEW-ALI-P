import React, { useState, useEffect } from 'react';
import styles from '@/styles/ReadyToWorkSection.module.css';

const ReadyToWorkSection = () => {
  const words = ['work', 'build'];
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [prevWordIndex, setPrevWordIndex] = useState(null);
  const [animationState, setAnimationState] = useState('in');

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationState('out');
      setTimeout(() => {
        setPrevWordIndex(activeWordIndex);
        setActiveWordIndex((prev) => (prev + 1) % words.length);
        setAnimationState('in');
      }, 800);
    }, 2500);

    return () => clearInterval(interval);
  }, [activeWordIndex, words.length]);

  useEffect(() => {
    if (animationState === 'in') {
      const timer = setTimeout(() => {
        setAnimationState('idle');
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [animationState]);

  // Initial animation trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationState('idle');
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={styles.backgroundSection}>
      <div className={styles.motionEffectsContainer}>
        <div className={styles.motionEffectsLayer}></div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          <div className={styles.leftContent}>
            <div className={styles.spacer}></div>
            
            <div className={styles.headlineContainer}>
              <div className={`${styles.headline} ${styles.headlineAnimationTypeWave} ${styles.headlineLetters}`}>
                <span className={`${styles.plainText} ${styles.textWrapper}`}>Ready to <br /></span>
                <span className={`${styles.dynamicWrapper} ${styles.textWrapper}`}>
                  {prevWordIndex !== null && (
                    <span 
                      key={prevWordIndex} 
                      className={styles.dynamicText}
                    >
                      {words[prevWordIndex].split('').filter(letter => letter.trim() !== '').map((letter, letterIndex) => (
                        <span 
                          key={letterIndex} 
                          className={`${styles.dynamicLetter} ${animationState === 'out' ? styles.animationOut : ''}`}
                          style={{ animationDelay: `${letterIndex * 0.03}s` }}
                        >
                          {letter}
                        </span>
                      ))}
                    </span>
                  )}
                  <span 
                    key={activeWordIndex} 
                    className={`${styles.dynamicText} ${styles.active}`}
                  >
                                          {words[activeWordIndex].split('').filter(letter => letter.trim() !== '').map((letter, letterIndex) => (
                        <span 
                          key={letterIndex} 
                          className={`${styles.dynamicLetter} ${animationState === 'in' ? styles.animationIn : ''}`}
                          style={{ animationDelay: `${letterIndex * 0.05}s` }}
                        >
                          {letter}
                        </span>
                      ))}
                  </span>
                </span>
                <span className={`${styles.plainText} ${styles.textWrapper}`}>together?</span>
              </div>
            </div>
            
            <div className={styles.buttonsContainer}>
              <a href="/contact/" className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`}>
                <span className={styles.elementorButtonContentWrapper}>
                  <span className={styles.elementorButtonText}>
                    <span className={styles.vamtamBtnText}>BUILD A PROJECT WITH US</span>
                  </span>
                </span>
              </a>
              <a href="/careers/" className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`}>
                <span className={styles.elementorButtonContentWrapper}>
                  <span className={styles.elementorButtonText}>
                    <span className={styles.vamtamBtnText}>BUILD A CAREER WITH US</span>
                  </span>
                </span>
              </a>
            </div>
            
            <div className={styles.bottomSpacer}></div>
          </div>
        </div>
      </div>
      
      <div className={styles.orangeAccent}></div>
    </section>
  );
};

export default ReadyToWorkSection;
