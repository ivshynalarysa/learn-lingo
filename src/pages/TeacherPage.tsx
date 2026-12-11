
import { useEffect, useState } from "react";
import { getTeachers } from "../services/teachersService";
import type { Teacher } from "../types/teacher";

function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(function () {
    async function fetchTeachers() {
      try {
        const response = await getTeachers(4);
        setTeachers(response.teachers);
      } catch (error) {
        console.error("Error fetching teachers:", error);
        setError("Не вдалося завантажити викладачів.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchTeachers();
  }, []);

  if (isLoading) {
    return <p>Завантаження викладачів...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>Our Teachers</h1>

      {teachers.length === 0 ? (
        <p>Викладачів не знайдено.</p>
      ) : (
        <ul>
          {teachers.map(function (teacher) {
            return (
              <li key={teacher.id}>
                <h2>
                  {teacher.name} {teacher.surname}
                </h2>
                <p>Languages: {teacher.languages.join(", ")}</p>
                <p>Rating: {teacher.rating}</p>
                <p>Price: ${teacher.price_per_hour} / hour</p>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

export default TeachersPage;
