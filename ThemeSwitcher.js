import React, { useState, useEffect } from 'react';
import './ThemeSwitcher.css';

const ThemeSwitcher = () => {
  // وضعیت تم رو از Local Storage می‌گیریم یا پیش‌فرض رو 'light' قرار می‌دیم
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light'
  );

  // هر بار که وضعیت 'theme' تغییر می‌کنه، useEffect اجرا می‌شه
  useEffect(() => {
    // کلاس قبلی رو از body پاک می‌کنیم
    document.body.classList.remove('light-theme', 'dark-theme');
    
    // کلاس تم فعلی رو به body اضافه می‌کنیم
    document.body.classList.add(`${theme}-theme`);
    
    // تم فعلی رو در Local Storage ذخیره می‌کنیم
    localStorage.setItem('theme', theme);
  }, [theme]); // این هوک فقط زمانی اجرا می‌شه که 'theme' تغییر کنه

  const toggleTheme = () => {
    // با کلیک، تم رو بین 'light' و 'dark' جابه‌جا می‌کنیم
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={toggleTheme} style={{
        padding: '10px 15px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        backgroundColor: 'var(--button-background)',
        color: 'var(--button-text)',
      }}>
        تغییر به تم {theme === 'light' ? 'تیره' : 'روشن'}
      </button>
    </div>
  );
};

export default ThemeSwitcher;