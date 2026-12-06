import styles from './App.module.css';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoCard from './components/TodoCard';
import { todos } from './todos';

export default function App() {
  console.log('App rendered');

  // Plain JS on dummy data (no hooks, no state)
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;
  const high = todos.filter((t) => t.priority === 'high').length;

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.container}>
        {/* ---------- Stats ---------- */}
        <section className={styles.stats}>
          <div className={`${styles.statCard} ${styles.statPrimary}`}>
            <span className={styles.statValue}>{total}</span>
            <span className={styles.statLabel}>Total tasks</span>
          </div>
          <div className={`${styles.statCard} ${styles.statMedium}`}>
            <span className={styles.statValue}>{active}</span>
            <span className={styles.statLabel}>Active</span>
          </div>
          <div className={`${styles.statCard} ${styles.statDone}`}>
            <span className={styles.statValue}>{completed}</span>
            <span className={styles.statLabel}>Completed</span>
          </div>
          <div className={`${styles.statCard} ${styles.statHigh}`}>
            <span className={styles.statValue}>{high}</span>
            <span className={styles.statLabel}>High priority</span>
          </div>
        </section>

        {/* ---------- Add Todo Form (component) ---------- */}
        <TodoForm />

        {/* ---------- Search + Filters ---------- */}
        <section className={styles.toolbar} aria-label="Search and filter">
          <input
            type="search"
            className={styles.search}
            placeholder="Search todos by title or description"
            aria-label="Search todos"
          />
          <div className={styles.filters}>
            <button type="button" className={`${styles.filter} ${styles.filterActive}`}>
              All <span className={styles.count}>{total}</span>
            </button>
            <button type="button" className={styles.filter}>
              Active <span className={styles.count}>{active}</span>
            </button>
            <button type="button" className={styles.filter}>
              Completed <span className={styles.count}>{completed}</span>
            </button>
          </div>
        </section>

        {/* ---------- Todo List (TodoCard components) ---------- */}
        <section className={styles.list} aria-label="Todo list">
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} />
          ))}
        </section>
      </main>
    </div>
  );
}
