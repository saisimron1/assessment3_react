import React from 'react';
import styles from './Card.module.css';

const Card = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>CSS Module Card</h2>
      <p>classes are renamed in the DOM.</p>
    </div>
  );
};

export default Card;
