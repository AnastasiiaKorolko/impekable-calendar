import React from 'react';
import {
  MdHome,
  MdDashboard,
  MdInbox,
  MdInventory2,
  MdReceiptLong,
  MdPeople,
  MdChat,
  MdCalendarMonth,
  MdHelpOutline,
  MdSettings,
} from 'react-icons/md';
import styles from '././Sidebar.module.css';

const NAV_ITEMS = [
  { icon: MdHome,          label: 'Home' },
  { icon: MdDashboard,     label: 'Dashboard' },
  { icon: MdInbox,         label: 'Inbox' },
  { icon: MdInventory2,    label: 'Products' },
  { icon: MdReceiptLong,   label: 'Invoices' },
  { icon: MdPeople,        label: 'Customers' },
  { icon: MdChat,          label: 'Chat Room' },
  { icon: MdCalendarMonth, label: 'Calendar', active: true },
  { icon: MdHelpOutline,   label: 'Help Center' },
  { icon: MdSettings,      label: 'Settings' },
];

const Sidebar = () => (
  <aside className={styles.sidebar}>
    <div className={styles.brand}>
      <span className={styles.brandName}>Impekable</span>
    </div>

    <div className={styles.searchWrap}>
      <input
        className={styles.searchInput}
        placeholder="Search transactions, invoices or help"
        readOnly
      />
    </div>

    <nav className={styles.nav}>
      {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
        <button
          key={label}
          className={`${styles.navItem}${active ? ` ${styles.active}` : ''}`}
        >
          <Icon className={styles.navIcon} size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
