import { useState } from "react";
import { BookOpen, Heart, Star } from "lucide-react";

import BookingForm from "../Modal/BookingForm/BookingForm";
import Modal from "../Modal/Modal";

import type { Teacher } from "../../types/teacher";
import toast from "react-hot-toast";
import { useFavorites } from "../../hooks/useFavorites";
import { useAuth } from "../../hooks/useAuth";

import styles from "./TeacherCard.module.css";

interface TeacherCardProps {
  teacher: Teacher;
  onFavoriteChange?: (teacherId: string) => void;
}

function TeacherCard({ teacher, onFavoriteChange }: TeacherCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isLoggedIn } = useAuth();

  function toggleExpanded() {
    setIsExpanded(function (prevState) {
      return !prevState;
    });
  }

  async function handleFavoriteClick() {
    if (!isLoggedIn) {
      toast.error("Please log in to add teachers to your favorites.");
      return;
    }

    const wasFavorite = isFavorite(teacher.id);
    const success = await toggleFavorite(teacher.id);

    if (success) {
      if (wasFavorite) {
        toast.success("Teacher removed from favorites.");
        onFavoriteChange?.(teacher.id);
      } else {
        toast.success("Teacher added to favorites.");
        onFavoriteChange?.(teacher.id);
      }
    } else {
      toast.error("Something went wrong. Please try again.");
    }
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
            onClick={handleFavoriteClick}
            aria-label={
              isFavorite(teacher.id)
                ? "Remove from favorites"
                : "Add to favorites"
            }
            aria-pressed={isFavorite(teacher.id)}
          >
            <Heart
              size={24}
              color={isFavorite(teacher.id) ? "#f4c550" : "#121417"}
              fill={isFavorite(teacher.id) ? "#f4c550" : "none"}
            />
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
            <p className={styles.experience}>{teacher.experience}</p>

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
            onClick={function () {
              setIsBookingOpen(true);
            }}
          >
            Book trial lesson
          </button>
        )}
      </div>

      {isBookingOpen && (
        <Modal
          type="booking"
          onClose={function () {
            setIsBookingOpen(false);
          }}
        >
          <BookingForm
            teacher={teacher}
            onClose={function () {
              setIsBookingOpen(false);
            }}
          />
        </Modal>
      )}
    </li>
  );
}

export default TeacherCard;
