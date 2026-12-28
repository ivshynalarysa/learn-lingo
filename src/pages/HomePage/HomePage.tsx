
import { Link } from "react-router-dom";
import { BookOpen, Globe, GraduationCap } from "lucide-react";

import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.label}>
            <Globe size={16} />
            Learn languages with confidence
          </span>

          <h1 className={styles.title}>
            Unlock your potential with
            <span> the perfect language tutor</span>
          </h1>

          <p className={styles.description}>
            Find your ideal language teacher and start speaking
            with confidence. Personalized lessons designed
            around your goals, level and schedule.
          </p>

          <Link to="/teachers" className={styles.button}>
            Get started
          </Link>

          <div className={styles.features}>
            <div className={styles.feature}>
              <GraduationCap size={22} />
              <span>Expert tutors</span>
            </div>

            <div className={styles.feature}>
              <BookOpen size={22} />
              <span>Personalized lessons</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualCircle}>
            <div className={styles.mainCard}>
              <span className={styles.cardEmoji}>🌍</span>
              <h2>Speak a new language</h2>
              <p>Your journey starts here!</p>
            </div>

            <div className={styles.floatingCard}>
              <span>✨</span>
              <div>
                <strong>Learn every day</strong>
                <p>One lesson at a time</p>
              </div>
            </div>

            <div className={styles.floatingBadge}>
              Hello!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage
