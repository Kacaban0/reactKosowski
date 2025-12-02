import React, { useEffect, useState } from 'react';

export default function ButtonMsg() {
  const storageKey = 'mini_portal_user';
  const [name, setName] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setName(saved);
  }, []);

  const handleClick = () => {
    const input = window.prompt('Podaj swoje imię:');
    if (input === null) return; 
    const trimmed = input.trim();
    if (trimmed.length === 0) {
      alert('Nie podałeś imienia.');
      return;
    }
    localStorage.setItem(storageKey, trimmed);
    setName(trimmed);
  };

  return (
    <div>
      <button className="btn btn-primary" onClick={handleClick}>Przedstaw się</button>
      {name && <div className="mt-2">Witaj ponownie, <strong>{name}</strong>!</div>}
    </div>
  );
}
