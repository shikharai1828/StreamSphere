import React, { useEffect, useState } from 'react';
let setThemeState;
export const handleTheme = () => {
  if (typeof setThemeState === 'function') {
    setThemeState(prev => !prev);
  }
};

const FormState = () => {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    setThemeState = setIsDark;
  }, []);

 

  useEffect(() => {
    
    if (isDark) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [isDark]);

  return (
    <div style={{ padding: '10px' }}>
      <button onClick={handleTheme}>
        Switch to {isDark ? 'Light' : 'Dark'} Theme
      </button>
    </div>
  );
};

export default FormState;
