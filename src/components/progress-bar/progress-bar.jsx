
import styles from './progress.module.css';
import { useScrollProgress } from './use-progress';

export const ProgressBar = () => {
  const progress = useScrollProgress();

  return (
    <div 
      className={styles.progress} 
      style={{
        width: `${progress}%`, 
      }}
    />
  );
};