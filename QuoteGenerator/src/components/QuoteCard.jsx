import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import ShareIcon from '@mui/icons-material/Share';
import AutorenewIcon from '@mui/icons-material/Autorenew';

export default function QuoteCard({
  quote,
  isFavorite,
  isCopied,
  onToggleFavorite,
  onCopy,
  onShare,
  onNewQuote,
  matchCount,
}) {
  if (!quote) {
    return (
      <article className="quote-card empty-state">
        <p className="empty-title">No quotes match your filter.</p>
        <p className="empty-subtitle">Try clearing your search or choosing another category.</p>
      </article>
    );
  }

  return (
    <article key={quote.id} className="quote-card fade-in">
      <div className="card-top">
        <span className="category-badge">{quote.category}</span>
        <span className="match-count">
          {matchCount} {matchCount === 1 ? 'quote' : 'quotes'} available
        </span>
      </div>

      <div className="quote-body">
        <FormatQuoteIcon className="quote-mark" />
        <blockquote className="quote-text">{quote.text}</blockquote>
        <p className="quote-author">— {quote.author}</p>
      </div>

      <div className="card-actions">
        <div className="icon-actions">
          <button
            type="button"
            className={`icon-btn ${isFavorite ? 'favorited' : ''}`}
            onClick={() => onToggleFavorite(quote)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          >
            {isFavorite ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
          </button>

          <button
            type="button"
            className={`icon-btn ${isCopied ? 'copied' : ''}`}
            onClick={() => onCopy(quote)}
            aria-label="Copy quote to clipboard"
            title="Copy quote"
          >
            {isCopied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => onShare(quote)}
            aria-label="Share quote"
            title="Share quote"
          >
            <ShareIcon fontSize="small" />
          </button>
        </div>

        <button type="button" className="primary-btn" onClick={onNewQuote}>
          <AutorenewIcon fontSize="small" />
          <span>New Quote</span>
        </button>
      </div>
    </article>
  );
}