
import { useEffect, useState } from "react";
import { getTeachers } from "../services/teachersService";
import TeacherCard from "../components/TacherCard/TeacherCard";
import type { Teacher } from "../types/teacher";

function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [lastKey, setLastKey] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(function () {
    async function loadTeachers() {
      try {
        const response = await getTeachers(4);

        setTeachers(response.teachers);
        setLastKey(response.lastKey);
        setHasMore(response.teachers.length === 4);
      } catch (error) {
        console.error("Error fetching teachers:", error);
        setError("Не вдалося завантажити викладачів.");
      } finally {
        setIsLoading(false);
      }
    }

    loadTeachers();
  }, []);

  async function loadMoreTeachers() {
    try {
      setIsLoadingMore(true);
      setError(null);

      const response = await getTeachers(4, lastKey);

      setTeachers(function (prevTeachers) {
        return [...prevTeachers, ...response.teachers];
      });

      setLastKey(response.lastKey);
      setHasMore(response.teachers.length === 4);
    } catch (error) {
      console.error("Error loading more teachers:", error);
      setError("Не вдалося завантажити викладачів.");
    } finally {
      setIsLoadingMore(false);
    }
  }

  if (isLoading) {
    return <p>Завантаження викладачів...</p>;
  }

  return (
    <main>
      <h1>Our Teachers</h1>

      {error && <p>{error}</p>}

      {teachers.length === 0 && !error ? (
        <p>No teachers found.</p>
      ) : (
        <ul>
          {teachers.map(function (teacher) {
            return (
              <TeacherCard
                key={teacher.id}
                teacher={teacher}
              />
            );
          })}
        </ul>
      )}

      {hasMore && teachers.length > 0 && (
        <button
          type="button"
          onClick={loadMoreTeachers}
          disabled={isLoadingMore}
        >
          {isLoadingMore ? "Loading..." : "Load more"}
        </button>
      )}
    </main>
  );
}

export default TeachersPage;

