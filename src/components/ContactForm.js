
import React, { useState } from 'react';
import styles from '@/styles/ContactForm.module.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    inquiry: '',
    region: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    description: ''
  });

  const offices = [
    {
      id: 1,
      name: 'NEW YORK',
      address: ['360 Lexington Avenue, 2nd Floor', 'New York, NY 10017'],
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    },
    {
      id: 2,
      name: 'MIAMI, FL',
      address: ['One Biscayne Tower, Suite #2700,', '2 South Biscayne Boulevard'],
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    },
    {
      id: 3,
      name: 'NEW JERSEY',
      address: ['One Evertrust Plaza, Suite 306', 'Jersey City, NJ 07302'],
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    },
    {
      id: 4,
      name: 'WASHINGTON DC',
      address: ['1250 I Street, NW, Suite 900', 'Washington, DC 20005'],
      phone: '212.849.4800',
      email: 'office@konstruktion.com'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <section className={styles.formSection}>
      <div className={styles.container}>
        <div className={styles.formColumn}>
          <div className={styles.formHeader}>
            <h3 className={styles.formTitle}>How can we help?</h3>
          </div>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formFields}>
              <div className={styles.fieldGroup}>
                <label htmlFor="inquiry" className={styles.fieldLabel}>
                  Select Inquiry
                </label>
                <div className={styles.selectWrapper}>
                  <select
                    name="inquiry"
                    id="inquiry"
                    className={styles.selectField}
                    value={formData.inquiry}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Construction">Construction</option>
                    <option value="Pre-Construction Services">Pre-Construction Services</option>
                    <option value="Design - Build">Design - Build</option>
                    <option value="Lump-Sum Contracting">Lump-Sum Contracting</option>
                  </select>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="region" className={styles.fieldLabel}>
                  Select Region
                </label>
                <div className={styles.selectWrapper}>
                  <select
                    name="region"
                    id="region"
                    className={styles.selectField}
                    value={formData.region}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Alaska">Alaska</option>
                    <option value="Midwest">Midwest</option>
                    <option value="Northwest">Northwest</option>
                    <option value="North Central">North Central</option>
                    <option value="Northeast">Northeast</option>
                    <option value="Pacific Islands Southwest">Pacific Islands Southwest</option>
                    <option value="South Central">South Central</option>
                    <option value="Southeast">Southeast</option>
                  </select>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="firstName" className={styles.fieldLabel}>
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  className={styles.textField}
                  placeholder="e.g. John"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="lastName" className={styles.fieldLabel}>
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  className={styles.textField}
                  placeholder="e.g. Smith"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="phone" className={styles.fieldLabel}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  className={styles.textField}
                  placeholder="e.g. +132437436"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  pattern="[0-9()#&+*-=.]+"
                  title="Only numbers and phone characters (#, -, *, etc) are accepted."
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="email" className={styles.fieldLabel}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className={styles.textField}
                  placeholder="e.g. john@youremail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="description" className={styles.fieldLabel}>
                  Description
                </label>
                <textarea
                  name="description"
                  id="description"
                  className={styles.textareaField}
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className={styles.submitGroup}>
                <button type="submit" className={styles.submitButton}>
                  <span className={styles.buttonContent}>
                    <span className={styles.buttonText}>Send</span>
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className={styles.officesColumn}>
          <div className={styles.officesHeader}>
            <h3 className={styles.officesTitle}>Our Offices</h3>
          </div>
          <div className={styles.officesGrid}>
            {offices.map((office) => (
              <div key={office.id} className={styles.officeCard}>
                <h3 className={styles.officeName}>{office.name}</h3>
                <div className={styles.officeAddress}>
                  {office.address.map((line, index) => (
                    <p key={index} className={styles.addressLine}>{line}</p>
                  ))}
                </div>
                <div className={styles.officeContacts}>
                  <a href={`tel:${office.phone}`} className={styles.contactLink}>
                    {office.phone}
                  </a>
                  <a href={`mailto:${office.email}`} className={styles.contactLink}>
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
