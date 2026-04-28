import React from 'react';
import { MdSettings, MdChat, MdNotifications } from 'react-icons/md';
import styles from '././Topbar.module.css';

const Topbar = () => (
  <header className={styles.topbar}>
    <button className={styles.iconBtn} title="Settings">
      <MdSettings size={20} />
    </button>
    <button className={styles.iconBtn} title="Chat">
      <MdChat size={20} />
    </button>
    <button className={styles.iconBtn} title="Notifications">
      <MdNotifications size={20} />
    </button>
    <div className={styles.user}>
      <span className={styles.userName}>John Doe</span>
      <div className={styles.avatar}>JD</div>
    </div>
  </header>
);

export default Topbar;
