import styles from './TodoForm.module.css';

export default function TodoForm() {
  console.log('TodoForm component rendered');

  return (
    <section className={styles.panel} data-component="TodoForm" aria-labelledby="form-heading">
      <h2 id="form-heading" className={styles.heading}>Add a new todo</h2>

      <form className={styles.form}>
        <div className={`${styles.field} ${styles.title}`}>
          <label htmlFor="title" className={styles.label}>Title</label>
          <input id="title" type="text" className={styles.input} placeholder="e.g. Submit the assignment" />
        </div>

        <div className={`${styles.field} ${styles.priority}`}>
          <label htmlFor="priority" className={styles.label}>Priority</label>
          <select id="priority" className={styles.input} defaultValue="medium">
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className={`${styles.field} ${styles.description}`}>
          <label htmlFor="description" className={styles.label}>Description</label>
          <textarea id="description" rows="3" className={`${styles.input} ${styles.textarea}`} placeholder="Add a few details about this task" />
        </div>

        <div className={styles.action}>
          <button type="button" className={styles.button}>+ Add todo</button>
        </div>
      </form>
    </section>
  );
}
