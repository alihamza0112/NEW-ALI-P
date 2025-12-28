import React from 'react';
import styles from '@/styles/ContactOffices.module.css';

const ContactOffices = () => {
  const offices = [
    {
      id: 1,
      name: 'New York',
      address: '360 Lexington Avenue, 2nd Floor\nNew York, NY 10017',
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    },
    {
      id: 2,
      name: 'New Jersey',
      address: 'One Evertrust Plaza, Suite 306\nJersey City, NJ 07302',
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    },
    {
      id: 3,
      name: 'Miami, FL',
      address: 'One Biscayne Tower, Suite #2700,\n2 South Biscayne Boulevard',
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    },
    {
      id: 4,
      name: 'New Jersey',
      address: 'One Biscayne Tower, Suite #2700,\n2 South Biscayne Boulevard',
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    }
  ];

  return (
    <section className={styles.officesSection}>
      <div className={styles.container}>
        <div className={styles.officesGrid}>
          {offices.map((office) => (
            <div key={office.id} className={styles.officeCard}>
              <div className={styles.officeHeader}>
                <h3 className={styles.officeName}>{office.name}</h3>
              </div>
              <div className={styles.officeAddress}>
                {office.address.split('\n').map((line, index) => (
                  <p key={index} className={styles.addressLine}>{line}</p>
                ))}
              </div>
              <div className={styles.officeContacts}>
                <a href={`tel:${office.phone}`} className={styles.contactLink}>
                  <span className={styles.contactText}>{office.phone}</span>
                </a>
                <a href={`mailto:${office.email}`} className={styles.contactLink}>
                  <span className={styles.contactText}>{office.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactOffices;
