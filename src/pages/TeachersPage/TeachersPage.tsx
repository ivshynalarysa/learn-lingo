import { useEffect, useRef, useState } from "react";

import { getTeachers } from "../../services/teachersService";
import Filters from "../../components/Filters/Filters";
import TeacherCard from "../../components/TeacherCard/TeacherCard";
import type { Teacher } from "../../types/teacher";

import styles from "./TeachersPage.module.css";

function TeachersPage() {
  const [allTeachers, setAllTeachers] = useState<Teacher[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);

  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const firstNewCardRef = useRef<HTMLLIElement | null>(null);
  const [firstNewCardIndex, setFirstNewCardIndex] = useState<number | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  // Завантаження всіх викладачів
  useEffect(function () {
    async function loadTeachers() {
      try {
        const response = await getTeachers(100);
        setAllTeachers(response.teachers);
      } catch (error) {
        console.error("Error fetching teachers:", error);
        setError("Не вдалося завантажити викладачів.");
      } finally {
        setIsLoading(false);
      }
    }

    loadTeachers();
  }, []);

  useEffect(
    function () {
      if (firstNewCardIndex !== null) {
        firstNewCardRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    [visibleCount, firstNewCardIndex],
  );

  // Унікальні мови викладання
  const languages = Array.from(
    new Set(
      allTeachers.flatMap(function (teacher) {
        return teacher.languages;
      }),
    ),
  ).sort();

  // Унікальні рівні учнів
  const levels = Array.from(
    new Set(
      allTeachers.flatMap(function (teacher) {
        return teacher.levels;
      }),
    ),
  ).sort();

  // Унікальні ціни за годину
  const prices = Array.from(
    new Set(
      allTeachers.map(function (teacher) {
        return teacher.price_per_hour;
      }),
    ),
  ).sort(function (a, b) {
    return a - b;
  });

  // Фільтрація викладачів
  const filteredTeachers = allTeachers.filter(function (teacher) {
    const matchesLanguage =
      !selectedLanguage || teacher.languages.includes(selectedLanguage);

    const matchesLevel =
      !selectedLevel || teacher.levels.includes(selectedLevel);

    const matchesPrice =
      maxPrice === null || teacher.price_per_hour <= maxPrice;

    return matchesLanguage && matchesLevel && matchesPrice;
  });

  // Кількість викладачів для відображення
  const visibleTeachers = filteredTeachers.slice(0, visibleCount);

  // Скидання пагінації після зміни фільтрів
  function handleLanguageChange(language: string) {
    setSelectedLanguage(language);
    setFirstNewCardIndex(null);
    setVisibleCount(4);
  }

  function handleLevelChange(level: string) {
    setSelectedLevel(level);
    setFirstNewCardIndex(null);
    setVisibleCount(4);
  }

  function handlePriceChange(price: number | null) {
    setMaxPrice(price);
    setFirstNewCardIndex(null);
    setVisibleCount(4);
  }

  // Завантаження наступних чотирьох карток
  function handleLoadMore() {
    setFirstNewCardIndex(visibleCount);
    setVisibleCount(function (prevCount) {
      return prevCount + 4;
    });
  }

  if (isLoading) {
    return <p>Loading teachers...</p>;
  }

  return (
    <main>
      <section className={styles.teachersSection}>
        <Filters
          languages={languages}
          levels={levels}
          prices={prices}
          selectedLanguage={selectedLanguage}
          selectedLevel={selectedLevel}
          maxPrice={maxPrice}
          onLanguageChange={handleLanguageChange}
          onLevelChange={handleLevelChange}
          onPriceChange={handlePriceChange}
        />

        {error && <p>{error}</p>}

        {!error && (
          <>
            {filteredTeachers.length === 0 ? (
              <p className={styles.messageNotFound}>
                No teachers found. Try changing the filters.
              </p>
            ) : (
              <ul className={styles.teachersList}>
                {visibleTeachers.map(function (teacher, index) {
                  return (
                    <li
                      key={teacher.id}
                      ref={index === firstNewCardIndex ? firstNewCardRef : null}
                      className={styles.teacherCardWrapper}
                      style={{ scrollMarginTop: "100px" }}
                    >
                      <TeacherCard teacher={teacher} />
                    </li>
                  );
                })}
              </ul>
            )}

            {visibleCount < filteredTeachers.length && (
              <div className={styles.buttonMoreWrap}>
                <button
                  className={styles.buttonMore}
                  type="button"
                  onClick={handleLoadMore}
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default TeachersPage;
