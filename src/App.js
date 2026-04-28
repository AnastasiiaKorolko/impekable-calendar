import React from 'react';
import Sidebar from '././components/Sidebar/Sidebar';
import Topbar from '././components/Topbar/Topbar';
import CalendarPage from './components/CalendarPage/CalendarPage';
import styles from './App.module.css';

const App = () => (
  <div className={styles.app}>
    <Sidebar />
    <div className={styles.main}>
      <Topbar />
      <main className={styles.content}>
        <CalendarPage />
      </main>
    </div>
  </div>
);

export default App;
