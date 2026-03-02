import { useState } from "react";
import "./App.css";

const allMovies = [
  {
    id: 1,
    title: "Bridgerton",
    year: 2020,
    genre: ["Romance", "Drama"],
    rating: 7.3,
    duration: "Series",
    director: "Chris Van Dusen",
    description:
      "The powerful Bridgerton family navigates love, marriage, and scandal in Regency-era London, while a mysterious gossip columnist watches their every move.",
    color: "#e8a0bf",
    bg: "linear-gradient(135deg, #1a0d12 0%, #3d1a28 50%, #1a0d12 100%)",
    tag: "ICONIC",
  },
  {
    id: 2,
    title: "The Notebook",
    year: 2004,
    genre: ["Romance", "Drama"],
    rating: 7.8,
    duration: "123 min",
    director: "Nick Cassavetes",
    description:
      "A poor and passionate young man falls in love with a rich girl, and they share a torrid but brief summer romance before she is swept away by her family.",
    color: "#f4c2c2",
    bg: "linear-gradient(135deg, #1a0a0a 0%, #3d1515 50%, #1a0a0a 100%)",
    tag: "TIMELESS",
  },
  {
    id: 3,
    title: "Emily in Paris",
    year: 2020,
    genre: ["Romance", "Comedy"],
    rating: 7.1,
    duration: "Series",
    director: "Darren Star",
    description:
      "An ambitious young American woman moves to Paris for an unexpected job opportunity, and must navigate the city's culture, love, and career challenges.",
    color: "#ff85a1",
    bg: "linear-gradient(135deg, #1a0008 0%, #3d0015 50%, #1a0008 100%)",
    tag: "CHIC",
  },
  {
    id: 4,
    title: "Mamma Mia!",
    year: 2008,
    genre: ["Musical", "Comedy"],
    rating: 6.4,
    duration: "108 min",
    director: "Phyllida Lloyd",
    description:
      "A young woman planning her wedding invites three of her mother's ex-lovers to the island hoping to find out which one is her father.",
    color: "#ffd700",
    bg: "linear-gradient(135deg, #141000 0%, #332800 50%, #141000 100%)",
    tag: "FUN",
  },
  {
    id: 5,
    title: "Pride & Prejudice",
    year: 2005,
    genre: ["Romance", "Historical"],
    rating: 7.8,
    duration: "129 min",
    director: "Joe Wright",
    description:
      "Sparks fly when spirited Elizabeth Bennet meets single, rich, and proud Mr. Darcy — but conflicting first impressions lead to misunderstandings.",
    color: "#c8a4d4",
    bg: "linear-gradient(135deg, #0e0014 0%, #220030 50%, #0e0014 100%)",
    tag: "CLASSIC",
  },
  {
    id: 6,
    title: "To All the Boys I've Loved Before",
    year: 2018,
    genre: ["Romance", "Teen"],
    rating: 7.1,
    duration: "99 min",
    director: "Susan Johnson",
    description:
      "Lara Jean's love life gets complicated when her secret letters to every boy she's ever loved are unexpectedly sent out.",
    color: "#ffb3c6",
    bg: "linear-gradient(135deg, #1a0510 0%, #3d0f25 50%, #1a0510 100%)",
    tag: "ADORABLE",
  },
  {
    id: 7,
    title: "Legally Blonde",
    year: 2001,
    genre: ["Comedy", "Romance"],
    rating: 6.9,
    duration: "96 min",
    director: "Robert Luketic",
    description:
      "When her boyfriend dumps her for someone more serious, Elle Woods follows him to Harvard Law School and ends up finding herself in the process.",
    color: "#ffc8e8",
    bg: "linear-gradient(135deg, #1a0011 0%, #3d0028 50%, #1a0011 100%)",
    tag: "QUEEN",
  },
  {
    id: 8,
    title: "Sex and the City",
    year: 1998,
    genre: ["Romance", "Comedy"],
    rating: 7.0,
    duration: "Series",
    director: "Darren Star",
    description:
      "Four women — Carrie, Miranda, Samantha, and Charlotte — navigate love, friendship, and fashion in the glamorous streets of New York City.",
    color: "#d4a0ff",
    bg: "linear-gradient(135deg, #0d0014 0%, #220030 50%, #0d0014 100%)",
    tag: "LEGENDARY",
  },
  {
    id: 9,
    title: "Crazy Rich Asians",
    year: 2018,
    genre: ["Romance", "Comedy"],
    rating: 6.9,
    duration: "120 min",
    director: "Jon M. Chu",
    description:
      "An American-born Chinese economics professor accompanies her boyfriend to his best friend's wedding in Singapore, only to discover he is from one of the country's wealthiest families.",
    color: "#ffd700",
    bg: "linear-gradient(135deg, #141000 0%, #2e2400 50%, #141000 100%)",
    tag: "GLAMOROUS",
  },
  {
    id: 10,
    title: "Little Women",
    year: 2019,
    genre: ["Drama", "Historical"],
    rating: 7.8,
    duration: "135 min",
    director: "Greta Gerwig",
    description:
      "The March sisters live and grow in post-Civil War America. The story follows their individual journeys as they navigate love, loss, and finding their own paths.",
    color: "#e8c49a",
    bg: "linear-gradient(135deg, #14100a 0%, #302418 50%, #14100a 100%)",
    tag: "BEAUTIFUL",
  },
  {
    id: 11,
    title: "The Devil Wears Prada",
    year: 2006,
    genre: ["Comedy", "Drama"],
    rating: 6.9,
    duration: "109 min",
    director: "David Frankel",
    description:
      "A smart but sensible new graduate lands a job as an assistant to Miranda Priestly, the most powerful and terrifying woman in fashion.",
    color: "#c0c0c0",
    bg: "linear-gradient(135deg, #0d0d0d 0%, #222222 50%, #0d0d0d 100%)",
    tag: "FIERCE",
  },
  {
    id: 12,
    title: "Outlander",
    year: 2014,
    genre: ["Romance", "Historical"],
    rating: 8.4,
    duration: "Series",
    director: "Ronald D. Moore",
    description:
      "A WWII combat nurse is swept back in time to 18th-century Scotland where she falls in love with a dashing Highland warrior while trying to return to the present.",
    color: "#a0c8a0",
    bg: "linear-gradient(135deg, #0a140a 0%, #182e18 50%, #0a140a 100%)",
    tag: "PASSIONATE",
  },
];

function StarRating({ rating }) {
  const stars = Math.round(rating / 2);
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`star ${s <= stars ? "filled" : "empty"}`}>
          ★
        </span>
      ))}
      <span className="rating-num">{rating}/10</span>
    </div>
  );
}

const VIEWS = { DISCOVER: "Discover", TOP_RATED: "Top Rated", WATCHLIST: "Watchlist" };

export default function App() {
  const [selected, setSelected] = useState(allMovies[0]);
  const [filter, setFilter] = useState("ALL");
  const [activeView, setActiveView] = useState(VIEWS.DISCOVER);
  const [watchlist, setWatchlist] = useState([]);

  const toggleWatchlist = (movie, e) => {
    e.stopPropagation();
    setWatchlist((prev) =>
      prev.find((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const isInWatchlist = (id) => watchlist.some((m) => m.id === id);

  // Derive movies based on active view
  let viewMovies = [...allMovies];
  if (activeView === VIEWS.TOP_RATED) {
    viewMovies = [...allMovies].sort((a, b) => b.rating - a.rating);
  } else if (activeView === VIEWS.WATCHLIST) {
    viewMovies = watchlist;
  }

  const allGenres = ["ALL", ...new Set(allMovies.flatMap((m) => m.genre))];
  const filtered =
    filter === "ALL" ? viewMovies : viewMovies.filter((m) => m.genre.includes(filter));

  const handleNavClick = (view) => {
    setActiveView(view);
    setFilter("ALL");
    if (view !== VIEWS.WATCHLIST) setSelected(allMovies[0]);
    else if (watchlist.length > 0) setSelected(watchlist[0]);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-main">CINEMA</span>
          <span className="logo-sub">ARCHIVE</span>
        </div>
        <nav className="nav">
          {Object.values(VIEWS).map((view) => (
            <button
              key={view}
              className={`nav-btn ${activeView === view ? "nav-active" : ""}`}
              onClick={() => handleNavClick(view)}
            >
              {view}
              {view === VIEWS.WATCHLIST && watchlist.length > 0 && (
                <span className="watchlist-count">{watchlist.length}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <div className="hero" style={{ background: selected.bg }}>
        <div className="hero-diagonal" />
        <div className="hero-year">{selected.year}</div>
        <div className="hero-content">
          <div className="hero-tag" style={{ background: selected.color }}>
            {selected.tag}
          </div>
          <h1 className="hero-title">{selected.title}</h1>
          <div className="hero-meta">
            <span>{selected.year} · {selected.duration}</span>
            <span>dir. {selected.director}</span>
          </div>
          <div className="hero-genres">
            {selected.genre.map((g) => (
              <span
                key={g}
                className="genre-badge"
                style={{ borderColor: selected.color + "44", color: selected.color }}
              >
                {g}
              </span>
            ))}
          </div>
          <p className="hero-desc">{selected.description}</p>
          <div className="hero-actions">
            <StarRating rating={selected.rating} />
            <button
              className={`watchlist-btn ${isInWatchlist(selected.id) ? "in-list" : ""}`}
              style={{
                borderColor: isInWatchlist(selected.id) ? selected.color : "#444",
                color: isInWatchlist(selected.id) ? selected.color : "#888",
              }}
              onClick={(e) => toggleWatchlist(selected, e)}
            >
              {isInWatchlist(selected.id) ? "♥ In Watchlist" : "♡ Add to Watchlist"}
            </button>
          </div>
        </div>
      </div>

      {/* View Title Bar */}
      <div className="view-bar">
        <div className="view-info">
          <span className="view-title">{activeView}</span>
          {activeView === VIEWS.TOP_RATED && (
            <span className="view-sub">Sorted by IMDb rating</span>
          )}
          {activeView === VIEWS.WATCHLIST && (
            <span className="view-sub">
              {watchlist.length === 0
                ? "Your watchlist is empty — add movies with ♡"
                : `${watchlist.length} ${watchlist.length === 1 ? "title" : "titles"} saved`}
            </span>
          )}
        </div>

        {/* Filter bar — hide on watchlist if empty */}
        {!(activeView === VIEWS.WATCHLIST && watchlist.length === 0) && (
          <div className="filter-pills">
            {allGenres.map((g) => (
              <button
                key={g}
                className={`filter-btn ${filter === g ? "active" : ""}`}
                onClick={() => setFilter(g)}
              >
                {g}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty watchlist state */}
      {activeView === VIEWS.WATCHLIST && watchlist.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">♡</div>
          <p className="empty-title">Your watchlist is empty</p>
          <p className="empty-sub">
            Go to <strong>Discover</strong> and click ♡ on any title to save it here.
          </p>
          <button className="empty-cta" onClick={() => handleNavClick(VIEWS.DISCOVER)}>
            Browse Movies
          </button>
        </div>
      ) : (
        /* Movie Grid */
        <div className="movie-grid">
          {filtered.length === 0 ? (
            <div className="no-results">No titles match this filter.</div>
          ) : (
            filtered.map((movie, i) => (
              <div
                key={movie.id}
                className={`movie-card ${selected.id === movie.id ? "active" : ""}`}
                onClick={() => setSelected(movie)}
                style={{
                  borderColor: selected.id === movie.id ? movie.color + "66" : "#161616",
                  boxShadow:
                    selected.id === movie.id
                      ? `0 0 0 1px ${movie.color}33, 0 20px 40px rgba(0,0,0,0.6)`
                      : undefined,
                  animationDelay: `${i * 40}ms`,
                }}
              >
                {/* Rank badge for Top Rated */}
                {activeView === VIEWS.TOP_RATED && (
                  <div className="rank-badge" style={{ color: movie.color }}>
                    #{i + 1}
                  </div>
                )}
                <div className="card-accent" style={{ background: movie.color }} />
                <div className="card-body">
                  <div className="card-top">
                    <span className="card-tag" style={{ color: movie.color }}>
                      {movie.tag}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span className="card-year">{movie.year}</span>
                      <button
                        className={`heart-btn ${isInWatchlist(movie.id) ? "hearted" : ""}`}
                        style={{ color: isInWatchlist(movie.id) ? movie.color : "#444" }}
                        onClick={(e) => toggleWatchlist(movie, e)}
                        title={isInWatchlist(movie.id) ? "Remove from watchlist" : "Add to watchlist"}
                      >
                        {isInWatchlist(movie.id) ? "♥" : "♡"}
                      </button>
                    </div>
                  </div>
                  <h3 className="card-title">{movie.title}</h3>
                  <p className="card-director">{movie.director}</p>
                  <p className="card-desc">{movie.description}</p>
                  <div className="card-footer">
                    <StarRating rating={movie.rating} />
                    <span className="card-duration">{movie.duration}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <span className="copy">CINEMA ARCHIVE © 2026</span>
        <span className="count">{allMovies.length} FILMS CURATED</span>
      </footer>
    </div>
  );
}