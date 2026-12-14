
import { useState } from "react";
import { BookOpen, Heart, Star } from "lucide-react";
import type { Teacher } from "../../types/teacher";
import styles from "./TeacherCard.module.css";

interface TeacherCardProps {
  teacher: Teacher;
}

function TeacherCard({ teacher }: TeacherCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  function toggleExpanded() {
    setIsExpanded(function (prevState) {
      return !prevState;
    });
  }

  return (
    <li className={styles.card}>
      <div className={styles.avatarWrapper}>
        <img
          className={styles.avatar}
          src={teacher.avatar_url}
          alt={`${teacher.name} ${teacher.surname}`}
        />
        <span className={styles.onlineIndicator} />
      </div>

      <div className={styles.content}>
        <div className={styles.topSection}>
          <div className={styles.teacherInfo}>
            <span className={styles.label}>Languages</span>
            <h2 className={styles.name}>
              {teacher.name} {teacher.surname}
            </h2>
          </div>

          <div className={styles.stats}>
            <span className={styles.stat}>
              <BookOpen size={16} />
              Lessons online
            </span>

            <span className={styles.stat}>
              Lessons done: {teacher.lessons_done}
            </span>

            <span className={styles.stat}>
              <Star size={16} className={styles.starIcon} />
              Rating: {teacher.rating}
            </span>

            <span className={styles.stat}>
              Price / 1 hour:
              <strong className={styles.price}>
                ${teacher.price_per_hour}
              </strong>
            </span>
          </div>

          <button
            className={styles.favoriteButton}
            type="button"
            disabled
            aria-label="Add to favorites (coming soon)"
          >
            <Heart size={24} />
          </button>
        </div>

        <div className={styles.description}>
          <p>
            <span className={styles.label}>Speaks: </span>
            <strong>{teacher.languages.join(", ")}</strong>
          </p>

          <p>
            <span className={styles.label}>Lesson Info: </span>
            {teacher.lesson_info}
          </p>

          <p>
            <span className={styles.label}>Conditions: </span>
            {teacher.conditions.join(". ")}
          </p>
        </div>

        {isExpanded && (
          <div className={styles.expandedContent}>
            <p className={styles.experience}>
              {teacher.experience}
            </p>

            <div className={styles.reviews}>
              {teacher.reviews.map(function (review, index) {
                return (
                  <div
                    className={styles.review}
                    key={`${review.reviewer_name}-${index}`}
                  >
                    <div className={styles.reviewHeader}>
                      <strong>{review.reviewer_name}</strong>

                      <span className={styles.reviewRating}>
                        <Star size={15} className={styles.starIcon} />
                        {review.reviewer_rating.toFixed(1)}
                      </span>
                    </div>

                    <p>{review.comment}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button
          className={styles.readMoreButton}
          type="button"
          onClick={toggleExpanded}
        >
          {isExpanded ? "Read less" : "Read more"}
        </button>

        <div className={styles.levels}>
          {teacher.levels.map(function (level, index) {
            return (
              <span
                className={
                  index === 0
                    ? `${styles.level} ${styles.activeLevel}`
                    : styles.level
                }
                key={level}
              >
                {level}
              </span>
            );
          })}
        </div>

        {isExpanded && (
          <button
            className={styles.bookButton}
            type="button"
            disabled
          >
            Book trial lesson
          </button>
        )}
      </div>
    </li>
  );
}

export default TeacherCard;

