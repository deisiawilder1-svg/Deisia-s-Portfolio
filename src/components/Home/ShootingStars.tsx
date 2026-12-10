import styles from './ShootingStars.module.css';

const ShootingStars = () => {
  return (
    <div className={styles.night} aria-hidden='true'>
      {Array.from({ length: 20 }).map((_, index) => (
        <span key={index} className={styles.shootingStar} />
      ))}
    </div>
  );
};

export default ShootingStars;