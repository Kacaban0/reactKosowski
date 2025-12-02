import React from 'react';

export default function Header({ title }) {
  return (
    <header className="mb-4">
      <h1 className="display-6">{title}</h1>
      <p className="lead">Witaj w mini-portalu — wyszukaj i poznaj popularne tytuły gier.</p>
    </header>
  );
}