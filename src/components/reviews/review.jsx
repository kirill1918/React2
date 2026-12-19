import {User} from '../Users/user';
import styles from './review.module.css'

export const Review = ({ review }) => {
  return (
    <div className={styles.root}>
      <span className={styles.author}>
        <User id={review.userId} />
      </span>
      <span className={styles.text}>{review.text}</span>
      <span className={styles.rating}>★ {review.rating}</span>
    </div>
  );
};