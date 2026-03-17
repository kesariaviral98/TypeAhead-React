import React, { useEffect, useMemo, useRef, useState } from "react";
import countries from "./countries.json";

const App = () => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);

  const normalizedQuery = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    return countries
      .filter(
        (c) =>
          c?.name?.common?.toLowerCase().includes(normalizedQuery) ||
          c?.name?.official?.toLowerCase().includes(normalizedQuery),
      )
      .slice(0, 10);
  }, [normalizedQuery]);

  const handleSelect = (country) => {
    setQuery(country.name.common);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleChange = (event) => {
    setQuery(event.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (!isOpen) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, matches.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const onClickOutside = (event) => {
      if (!inputRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [isOpen]);

  return (
    <div style={{ maxWidth: 420, margin: "2rem auto", position: "relative" }}>
      <label style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
        TypeAhead
      </label>
      <input
        id="country-search"
        ref={inputRef}
        value={query}
        onChange={handleChange}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder="Search for a country..."
        autoComplete="off"
        style={{
          width: "100%",
          padding: "10px 12px",
          border: "1px solid",
          fontSize: 16,
        }}
      />

      {isOpen && matches.length > 0 && (
        <ul
          role="listbox"
          aria-label="Country suggestions"
          style={{
            position: "absolute",
            width: "100%",
            border: "1px solid ",
          }}
        >
          {matches.map((country, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={country.cca3 || country.name.common}
                role="option"
                aria-selected={isActive}
                onMouseDown={(event) => {
                  event.preventDefault();
                  handleSelect(country);
                }}
                onMouseEnter={() => setActiveIndex(index)}
                style={{
                  padding: "10px 12px",
                  background: isActive ? "yellow" : "transparent",
                }}
              >
                {country.name.common}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default App;
