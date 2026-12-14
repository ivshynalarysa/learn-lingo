
import type { Teacher } from "../../types/teacher";

interface TeacherCardProps {
  teacher: Teacher;
}

function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <li>
      <img
        src={teacher.avatar_url}
        alt={`${teacher.name} ${teacher.surname}`}
        width="100"
      />

      <h2>
        {teacher.name} {teacher.surname}
      </h2>

      <p>Languages: {teacher.languages.join(", ")}</p>
      <p>Levels: {teacher.levels.join(", ")}</p>
      <p>Rating: {teacher.rating}</p>
      <p>Reviews: {teacher.reviews.length}</p>
      <p>Price: ${teacher.price_per_hour} / hour</p>
      <p>Lessons done: {teacher.lessons_done}</p>
      <p>Lesson info: {teacher.lesson_info}</p>
      <p>Conditions: {teacher.conditions.join(", ")}</p>
      <p>Experience: {teacher.experience}</p>
    </li>
  );
}

export default TeacherCard;
