import { memo, useState } from 'react';

function MenuItemCard({ item, onAdd }) {
  const [imgError, setImgError] = useState(false);
  const photoUrl = item.photoUrl?.trim();

  return (
    <article className="card menu-card">
      {photoUrl && !imgError ? (
        <img
          src={photoUrl}
          alt={item.name}
          className="thumb"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="thumb" aria-hidden="true">
          {item.name.charAt(0)}
        </div>
      )}

      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>

      <button
        className="btn"
        disabled={!item.available}
        onClick={() => onAdd(item)}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  );
}

export default memo(MenuItemCard);