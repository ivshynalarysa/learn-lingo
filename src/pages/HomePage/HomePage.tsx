
import { Link } from "react-router-dom";
import yellowCardImage from "../../assets/yellowcard.jpg";
import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <section className={styles.hero}>
      
        <div className={styles.content}>
         <h1 className={styles.title}>
            Unlock your potential with
                  the perfect <span className={styles.highlight}>
                  language</span> tutors
          </h1>

          <p className={styles.description}>
            Find your ideal language teacher and start speaking
            with confidence. Personalized lessons designed
            around your goals, level and schedule.
          </p>

          <Link to="/teachers" className={styles.button}>
            Get started
          </Link>
          </div>
          <div className={styles.imageContainer}>
              <img src={yellowCardImage}
                  alt="Image"
                  className={styles.image}/>
          </div>
                  <ul className={styles.statistics}>
                     <li className={styles.statisticsItem}>
                        <span className={styles.statisticsNumber}>
                          32,000 +
                          </span>
                          Experienced <br/>
                          tutors
                      </li>
                      <li className={styles.statisticsItem}>
                        <span className={styles.statisticsNumber}>
                          300,000 +
                          </span>
                          5-star tutor <br/>
                           reviews
                      </li>
                      <li className={styles.statisticsItem}>
                        <span className={styles.statisticsNumber}>
                          120 +
                          </span>
                          Subjects <br/>
                          taught
                      </li>
                      <li className={styles.statisticsItem}>
                        <span className={styles.statisticsNumber}>
                          200 +
                          </span>
                          Tutor <br/>
                          nationalities
                      </li>

                  </ul>
            

            
          
        

    </section>
  );
}

export default HomePage
