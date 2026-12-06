import styles from './TodoCard.module.css';

const priorityLabel = { high: 'High', medium: 'Medium', low: 'Low' };

export default function TodoCard({ todo }) {
  console.log('TodoCard rendered:', todo.title);

  const { title, description, priority, completed, date } = todo;

  return (
    <article
      className={`${styles.card} ${styles[priority]} ${completed ? styles.completed : ''}`}
      data-component="TodoCard"
    >
      <div className={styles.top}>
        <span className={styles.badge}>{priorityLabel[priority]} priority</span>
        {completed && <span className={styles.status}>Done</span>}
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <p className={styles.date}>Due {date}</p>

      <div className={styles.actions}>
        <button type="button" className={`${styles.btn} ${styles.complete}`}>
          {completed ? 'Completed' : 'Complete'}
        </button>
        <button type="button" className={`${styles.btn} ${styles.edit}`}>Edit</button>
        <button type="button" className={`${styles.btn} ${styles.delete}`}>Delete</button>
      </div>
    </article>
  );
}
