import { useState } from 'react';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { CATEGORIES, QUOTES } from './data/quotes';
import FilterBar from './components/FilterBar';
import QuoteCard from './components/QuoteCard';
import FavoritesDrawer from './components/FavoritesDrawer';
import Toast from './components/Toast';

const STORAGE_KEY = 'muse_favorite_quotes';

const loadFavorites = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentQuoteId, setCurrentQuoteId] = useState(QUOTES[0].id);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (message) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(''), 2200);
  };

  const filteredQuotes = QUOTES.filter((quote) => {
    const matchesCategory =
      selectedCategory === 'All' || quote.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      quote.text.toLowerCase().includes(query) ||
      quote.author.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const currentQuote =
    filteredQuotes.find((q) => q.id === currentQuoteId) ||
    filteredQuotes[0] ||
    null;

  const pickRandomQuote = (pool, excludeId) => {
    if (pool.length === 0) return;
    if (pool.length === 1) {
      setCurrentQuoteId(pool[0].id);
      return;
    }
    const candidates = pool.filter((q) => q.id !== excludeId);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    setCurrentQuoteId(next.id);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const pool = QUOTES.filter((quote) => {
      const matchesCategory = category === 'All' || quote.category === category;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        quote.text.toLowerCase().includes(query) ||
        quote.author.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    if (pool.length > 0 && !pool.some((q) => q.id === currentQuoteId)) {
      setCurrentQuoteId(pool[0].id);
    }
  };

  const handleToggleFavorite = (quote) => {
    const exists = favorites.some((item) => item.id === quote.id);
    const updated = exists
      ? favorites.filter((item) => item.id !== quote.id)
      : [quote, ...favorites];

    setFavorites(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    showToast(exists ? 'Removed from favorites' : 'Saved to favorites');
  };

  const handleCopy = async (quote) => {
    const text = `"${quote.text}" — ${quote.author}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(quote.id);
      showToast('Quote copied to clipboard');
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      showToast('Unable to copy quote');
    }
  };

  const handleShare = async (quote) => {
    const text = `"${quote.text}" — ${quote.author}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Daily Quote', text });
      } catch {
        // User cancelled share sheet
      }
    } else {
      handleCopy(quote);
    }
  };

  const isCurrentFavorite = currentQuote
    ? favorites.some((item) => item.id === currentQuote.id)
    : false;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-icon">
            <AutoAwesomeIcon fontSize="small" />
          </span>
          <div>
            <h1>Muse</h1>
            <p>Daily reflections & curated quotes</p>
          </div>
        </div>

        <button
          type="button"
          className="favorites-toggle"
          onClick={() => setIsDrawerOpen(true)}
          aria-label={`Open favorites (${favorites.length})`}
        >
          <FavoriteIcon fontSize="small" />
          <span>Favorites</span>
          <span className="count-badge">{favorites.length}</span>
        </button>
      </header>

      <main className="main-content">
        <FilterBar
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <QuoteCard
          quote={currentQuote}
          isFavorite={isCurrentFavorite}
          isCopied={copiedId === currentQuote?.id}
          onToggleFavorite={handleToggleFavorite}
          onCopy={handleCopy}
          onShare={handleShare}
          onNewQuote={() => pickRandomQuote(filteredQuotes, currentQuote?.id)}
          matchCount={filteredQuotes.length}
        />
      </main>

      <FavoritesDrawer
        isOpen={isDrawerOpen}
        favorites={favorites}
        onClose={() => setIsDrawerOpen(false)}
        onRemove={handleToggleFavorite}
        onCopy={handleCopy}
      />

      <Toast message={toastMessage} />
    </div>
  );
}