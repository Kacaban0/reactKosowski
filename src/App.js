import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import CardItem from './components/CardItem';
import ButtonMsg from './components/ButtonMsg';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App({ items, quotes }) {
  const [bgColor, setBgColor] = useState('');
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState(items);

  useEffect(() => {
    const randomColor = () => {
      const r = Math.floor(180 + Math.random() * 75);
      const g = Math.floor(180 + Math.random() * 75);
      const b = Math.floor(180 + Math.random() * 75);
      return `rgb(${r}, ${g}, ${b})`;
    };
    setBgColor(randomColor());
  }, []);

  useEffect(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      setFiltered(items);
    } else {
      setFiltered(
        items.filter(([title]) => title.toLowerCase().includes(q))
      );
    }
  }, [search, items]);

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="app-root" style={{ backgroundColor: bgColor, minHeight: '100vh' }}>
      <div className="container py-4">
        <Header title="Portal o grach komputerowych" />

        <div className="d-flex align-items-center gap-3 mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Szukaj... (wyszukaj po tytule)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Szukaj"
          />
          <ButtonMsg />
        </div>

        <div className="mb-3">
          <strong>Hasło dnia:</strong> <em>{randomQuote}</em>
        </div>

        <div className="row">
          {filtered.length === 0 ? (
            <div className="col-12">
              <div className="alert alert-warning">Brak wyników dla: "{search}"</div>
            </div>
          ) : (
            filtered.map(([title, desc], idx) => (
              <div key={title + idx} className="col-md-6 col-lg-4 mb-3">
                <CardItem title={title} description={desc} />
              </div>
            ))
          )}
        </div>

        <footer className="mt-4 text-muted small">Mini-Portal, życzę miłego dnia prosze Pana!.</footer>
      </div>
    </div>
  );
}
