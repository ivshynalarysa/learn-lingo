
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import styles from "./Filters.module.css";

interface FiltersProps {
  languages: string[];
  levels: string[];
  prices: number[];
  selectedLanguage: string;
  selectedLevel: string;
  maxPrice: number | null;
  onLanguageChange: (language: string) => void;
  onLevelChange: (level: string) => void;
  onPriceChange: (price: number | null) => void;
}

type DropdownType = "language" | "level" | "price" | null;

function Filters({
  languages,
  levels,
  prices,
  selectedLanguage,
  selectedLevel,
  maxPrice,
  onLanguageChange,
  onLevelChange,
  onPriceChange,
}: FiltersProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownType>(null);
  const filtersRef = useRef<HTMLElement>(null);

  useEffect(function () {
    function handleClickOutside(event: MouseEvent) {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return function () {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function toggleDropdown(dropdown: DropdownType) {
    setOpenDropdown(function (current) {
      return current === dropdown ? null : dropdown;
    });
  }

  function handleLanguageSelect(language: string) {
    onLanguageChange(language);
    setOpenDropdown(null);
  }

  function handleLevelSelect(level: string) {
    onLevelChange(level);
    setOpenDropdown(null);
  }

  function handlePriceSelect(price: number | null) {
    onPriceChange(price);
    setOpenDropdown(null);
  }

  return (
    <section className={styles.filters} ref={filtersRef}>
      {/* Language dropdown */}
      <div className={styles.filter}>
        <label>Languages</label>

        <button
          type="button"
          className={styles.filterButton1}
          onClick={function () {
            toggleDropdown("language");
          }}
          aria-expanded={openDropdown === "language"}
        >
          <span>{selectedLanguage || "All languages"}</span>
          <ChevronDown size={20} />
        </button>

        {openDropdown === "language" && (
          <ul className={styles.optionsList}>
            <li>
              <button
                type="button"
                className={!selectedLanguage ? styles.selectedOption : ""}
                onClick={function () {
                  handleLanguageSelect("");
                }}
              >
                
              </button>
            </li>

            {languages.map(function (language) {
              return (
                <li className={styles.optionsItem}
                  key={language}>
                  <button
                    type="button"
                    className={
                      selectedLanguage === language
                        ? styles.selectedOption
                        : ""
                    }
                    onClick={function () {
                      handleLanguageSelect(language);
                    }}
                  >
                    {language}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Level dropdown */}
      <div className={styles.filter}>
        <label>Level of knowledge</label>

        <button
          type="button"
          className={styles.filterButton2}
          onClick={function () {
            toggleDropdown("level");
          }}
          aria-expanded={openDropdown === "level"}
        >
          <span>{selectedLevel || "All levels"}</span>
          <ChevronDown size={20} />
        </button>

        {openDropdown === "level" && (
          <ul className={styles.optionsList}>
            <li 
            >
              <button
                type="button"
                className={!selectedLevel ? styles.selectedOption : ""}
                onClick={function () {
                  handleLevelSelect("");
                }}
              >
                
              </button>
            </li>

            {levels.map(function (level) {
              return (
                <li className={styles.optionsItem}
                  key={level}>
                  <button
                    type="button"
                    className={
                      selectedLevel === level
                        ? styles.selectedOption
                        : ""
                    }
                    onClick={function () {
                      handleLevelSelect(level);
                    }}
                  >
                    {level}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Price dropdown */}
      <div className={styles.filter}>
        <label>Price</label>

        <button
          type="button"
          className={styles.filterButton3}
          onClick={function () {
            toggleDropdown("price");
          }}
          aria-expanded={openDropdown === "price"}
        >
          <span>{maxPrice === null ? "Prices" : `${maxPrice} $`}</span>
          <ChevronDown size={20} />
        </button>

        {openDropdown === "price" && (
          <ul className={styles.optionsList}>
            <li>
              <button
                type="button"
                className={maxPrice === null ? styles.selectedOption : ""}
                onClick={function () {
                  handlePriceSelect(null);
                }}
              >
                
              </button>
            </li>

            {prices.map(function (price) {
              return (
                <li className={styles.optionsItem}
                  key={price}>
                  <button
                    type="button"
                    className={
                      maxPrice === price ? styles.selectedOption : ""
                    }
                    onClick={function () {
                      handlePriceSelect(price);
                    }}
                  >
                    {price} $
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Filters;
