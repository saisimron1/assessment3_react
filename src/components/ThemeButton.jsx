import React, { useState, useEffect } from 'react';
import styles from './ThemeButton.module.css';

const ThemeButton = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Add smooth global transitions to the body
    document.body.style.transition = 'background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1), color 0.8s ease';
    
    if (isDark) {
      document.body.style.backgroundColor = '#0b0f19'; // Deep rich slate/navy
      document.body.style.color = '#f8fafc';
      
      // Setting elegant CSS variables for other components (like Card) to consume
      document.documentElement.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.03)');
      document.documentElement.style.setProperty('--card-border', 'rgba(255, 255, 255, 0.05)');
      document.documentElement.style.setProperty('--card-shadow', 'rgba(0, 0, 0, 0.5)');
      document.documentElement.style.setProperty('--text-primary', '#2dd4bf'); // Teal accent
    } else {
      document.body.style.backgroundColor = '#f1f5f9'; // Soft modern white/gray
      document.body.style.color = '#1e293b';

      document.documentElement.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.7)');
      document.documentElement.style.setProperty('--card-border', 'rgba(255, 255, 255, 1)');
      document.documentElement.style.setProperty('--card-shadow', 'rgba(148, 163, 184, 0.15)');
      document.documentElement.style.setProperty('--text-primary', '#f97316'); // Orange accent
    }
  }, [isDark]);

  return (
    <button
      className={`${styles.base} ${isDark ? styles.dark : styles.light}`}
      onClick={() => setIsDark(!isDark)}
    >
      <span className={styles.icon}>{isDark ? '🌙' : '☀️'}</span>
      <span>{isDark ? 'Dark Mode Active' : 'Light Mode Active'}</span>
    </button>
  );
};

export default ThemeButton;
