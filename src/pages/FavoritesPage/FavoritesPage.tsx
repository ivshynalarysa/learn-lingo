import { useEffect, useState } from "react";

import { useAuth } from "../../hooks/useAuth";
import { useFavorites } from "../../hooks/useFavorites";
import { getTeachers } from "../../services/teachersService";

import type { Teacher } from "../../types/teacher";

import TeacherCard from "../../components/TeacherCard/TeacherCard";

import styles from "./FavoritesPage.module.css";

function FavoritesPage() {
  const { user } = useAuth();
  const { favorites, isLoading: isFavoritesLoading } = useFavorites();

  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(function () {
    async function fetchTeachers() {
      try {
        setIsLoading(true);

        const response = await getTeachers(100);
        setTeachers(response.teachers);
      } catch (error) {
        console.error("Error fetching teachers:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchTeachers();
  }, []);

  if (!user) {
    return (
      <main className={styles.container}>
        <p>Please log in to see your favorite teachers.</p>
      </main>
    );
  }

  if (isLoading || isFavoritesLoading) {
    return (
      <main className={styles.container}>
        <p>Loading favorites...</p>
      </main>
    );
  }

  const favoriteTeachers = teachers.filter(function (teacher) {
    return favorites.includes(teacher.id);
  });

  return (
    <main className={styles.container}>
      {favoriteTeachers.length === 0 ? (
        <p className={styles.emptyMessage}>
          You haven't added any teachers to your favorites yet.
        </p>
      ) : (
        <ul className={styles.list}>
          {favoriteTeachers.map(function (teacher) {
            return (
              <TeacherCard
                key={teacher.id}
                teacher={teacher}
                onFavoriteChange={function (teacherId) {
                  setTeachers(function (prevTeachers) {
                    return prevTeachers.filter(function (item) {
                      return item.id !== teacherId;
                    });
                  });
                }}
              />
            );
          })}
        </ul>
      )}
    </main>
  );
}

export default FavoritesPage;
