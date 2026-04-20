import { useEffect, useId, useMemo, useRef, useState } from "react";
import countries from "./countries.json";

const RESULT_LIMIT = 8;

function App() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const listboxId = useId();

  const normalizedQuery = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }

    return countries
      .filter((country) => {
        const commonName = country?.name?.common?.toLowerCase() ?? "";
        const officialName = country?.name?.official?.toLowerCase() ?? "";

        return (
          commonName.includes(normalizedQuery) ||
          officialName.includes(normalizedQuery)
        );
      })
      .slice(0, RESULT_LIMIT);
  }, [normalizedQuery]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const handleSelect = (country) => {
    setQuery(country.name.official);
    setSelectedCountry(country);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleChange = (event) => {
    setQuery(event.target.value);
    setSelectedCountry(null);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!matches.length) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => Math.min(prev + 1, matches.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => (prev <= 0 ? matches.length - 1 : prev - 1));
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      handleSelect(matches[activeIndex]);
    }
  };

  const showDropdown = isOpen && normalizedQuery;
  const showEmptyState = showDropdown && matches.length === 0;

  return (
    <main className="page-shell">
      <section className="search-card" ref={wrapperRef}>
        <p className="eyebrow text-3xl">Country Search</p>
        <p className="intro">
          Search by common or official country name, then use the keyboard to
          move through suggestions.
        </p>

        <label className="search-label" htmlFor="country-search">
          Find a country
        </label>
        <input
          id="country-search"
          className="search-input"
          value={query}
          onChange={handleChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Start typing a country name"
          autoComplete="off"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-activedescendant={
            activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
        />

        {showDropdown && (
          <div className="results-panel">
            {showEmptyState ? (
              <p className="empty-state">No matching countries found.</p>
            ) : (
              <ul className="results-list" id={listboxId} role="listbox">
                {matches.map((country, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <li key={country.cca3 || country.name.common}>
                      <button
                        id={`${listboxId}-${index}`}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`result-item${isActive ? " active" : ""}`}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => handleSelect(country)}
                      >
                        <span>{country.name.official}</span>
                        <span className="result-meta">{country.region}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        <div className="status-row">
          <span>{matches.length ? `${matches.length} suggestions` : "Ready"}</span>
          <span>Top {RESULT_LIMIT} matches</span>
        </div>

        {selectedCountry && (
          <article className="selection-card">
            <p className="selection-label">Selected country</p>
            <h2>{selectedCountry.name.official}</h2>
            <dl>
              <div>
                <dt>Common name</dt>
                <dd>{selectedCountry.name.common}</dd>
              </div>
              <div>
                <dt>Region</dt>
                <dd>{selectedCountry.region}</dd>
              </div>
              <div>
                <dt>Capital</dt>
                <dd>{selectedCountry.capital?.join(", ") || "N/A"}</dd>
              </div>
            </dl>
          </article>
        )}
      </section>
    </main>
  );
}

export default App;
