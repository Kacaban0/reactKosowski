import React from 'react';

export default function CardItem({ title, description }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text flex-grow-1">{description}</p>
        <div className="mt-2 text-end">
          <button className="btn btn-sm btn-outline-primary" onClick={() => alert(`${title} — więcej informacji wkrótce!`)}>Szczegóły</button>
        </div>
      </div>
    </div>
  );
}
