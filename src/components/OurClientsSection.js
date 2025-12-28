import React from 'react';
import Image from 'next/image';
import styles from '@/styles/OurClientsSection.module.css';

const OurClientsSection = () => {
  const clientLogos = [
    {
      id: 1,
      src: "https://konstruktion.vamtam.com/wp-content/uploads/2022/10/lafeminite.svg",
      alt: "La-féminité"
    },
    {
      id: 2,
      src: "https://konstruktion.vamtam.com/wp-content/uploads/2022/10/salute.svg",
      alt: "Salute"
    },
    {
      id: 3,
      src: "https://konstruktion.vamtam.com/wp-content/uploads/2022/10/debebe.svg",
      alt: "de bébé"
    },
    {
      id: 4,
      src: "https://konstruktion.vamtam.com/wp-content/uploads/2022/10/skole.svg",
      alt: "Skole"
    },
    {
      id: 5,
      src: "https://konstruktion.vamtam.com/wp-content/uploads/2022/10/jolie.svg",
      alt: "JOLIE."
    }
  ];

  return (
    <section className={styles.ourClientsSection}>
      <div className={styles.container}>
        <div className={styles.leftColumn}>
          <div className={styles.titleWrapper}>
            <h3 className={styles.title}>Our clients</h3>
          </div>
        </div>
        
        <div className={styles.rightColumn}>
          <div className={styles.logosContainer}>
            {clientLogos.map((logo) => (
              <div key={logo.id} className={styles.logoWrapper}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={100}
                  height={30}
                  className={styles.logo}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurClientsSection;
