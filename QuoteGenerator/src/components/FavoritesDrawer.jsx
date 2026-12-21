import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';

export default function FavoritesDrawer({
  isOpen,
  favorites,
  onClose,
  onRemove,
  onCopy,
}) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="favorites-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Saved favorite quotes"
      >
        <div className="drawer-header">
          <h2>Saved Favorites ({favorites.length})</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close favorites drawer"
          >
            <CloseIcon fontSize="small" />
          </button>
        </div>

        <div className="drawer-content">
          {favorites.length === 0 ? (
            <div className="drawer-empty">
              <FavoriteBorderIcon className="drawer-empty-icon" />
              <p>You haven't saved any quotes yet.</p>
              <span>Tap the heart icon on a quote to keep it here.</span>
            </div>
          ) : (
            <ul className="favorites-list">
              {favorites.map((item) => (
                <li key={item.id} className="favorite-item">
                  <span className="favorite-category">{item.category}</span>
                  <p className="favorite-text">“{item.text}”</p>
                  <div className="favorite-footer">
                    <span className="favorite-author">— {item.author}</span>
                    <div className="favorite-actions">
                      <button
                        type="button"
                        className="icon-btn small"
                        onClick={() => onCopy(item)}
                        aria-label="Copy favorite quote"
                        title="Copy"
                      >
                        <ContentCopyIcon fontSize="inherit" />
                      </button>
                      <button
                        type="button"
                        className="icon-btn small danger"
                        onClick={() => onRemove(item)}
                        aria-label="Remove favorite quote"
                        title="Remove"
                      >
                        <DeleteOutlineIcon fontSize="inherit" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}