import React, { useState, useEffect } from 'react';
import { MdClose, MdDeleteOutline } from 'react-icons/md';
import styles from '././EventModal.module.css';

const COLOR_OPTIONS = [
  { label: 'Blue',   value: '#4a90d9' },
  { label: 'Green',  value: '#27ae60' },
  { label: 'Red',    value: '#e74c3c' },
  { label: 'Orange', value: '#f39c12' },
  { label: 'Purple', value: '#8e44ad' },
  { label: 'Teal',   value: '#16a085' },
  { label: 'Pink',   value: '#e91e8c' },
  { label: 'Dark',   value: '#2c3e50' },
];

const toLocalDatetime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const EventModal = ({ event, slotStart, onSave, onDelete, onClose }) => {
  const isEdit = !!event;

  const defaultStart = slotStart ? new Date(slotStart) : new Date();
  const defaultEnd   = new Date((slotStart ? new Date(slotStart) : new Date()).getTime() + 60 * 60 * 1000);

  const [title,  setTitle]  = useState(event?.title  ?? '');
  const [start,  setStart]  = useState(toLocalDatetime(event?.start  ?? defaultStart));
  const [end,    setEnd]    = useState(toLocalDatetime(event?.end    ?? defaultEnd));
  const [color,  setColor]  = useState(event?.color  ?? '#4a90d9');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const validate = () => {
    const errs = {};
    const now  = new Date();

    if (!title.trim()) {
      errs.title = 'Event name is required';
    } else if (title.trim().length > 30) {
      errs.title = 'Max 30 characters allowed';
    }

    if (!start) {
      errs.start = 'Start date & time is required';
    } else if (new Date(start) < now) {
      errs.start = 'Start date cannot be in the past';
    }

    if (!end) {
      errs.end = 'End date & time is required';
    } else if (start && new Date(end) <= new Date(start)) {
      errs.end = 'End must be after start';
    }

    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({
      ...(event ?? {}),
      title: title.trim(),
      start: new Date(start),
      end:   new Date(end),
      color,
    });
  };

  const clearError = (field) =>
    setErrors((prev) => ({ ...prev, [field]: null }));

  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={styles.modal}>

        <div className={styles.header}>
          <h3 className={styles.title}>{isEdit ? 'Edit Event' : 'New Event'}</h3>
          <button className={styles.closeBtn} onClick={onClose} title="Close">
            <MdClose size={20} />
          </button>
        </div>

        <div className={styles.body}>

          <div className={styles.field}>
            <label className={styles.label}>Event Name *</label>
            <input
              className={`${styles.input}${errors.title ? ` ${styles.hasError}` : ''}`}
              value={title}
              maxLength={31}
              autoFocus
              placeholder="Enter event name (max 30 chars)"
              onChange={(e) => { setTitle(e.target.value); clearError('title'); }}
            />
            {errors.title
              ? <p className={styles.errorMsg}>{errors.title}</p>
              : <p className={`${styles.charCount}${title.length > 25 ? ` ${styles.warn}` : ''}`}>
                  {title.length}/30
                </p>
            }
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Start Date & Time *</label>
            <input
              type="datetime-local"
              className={`${styles.input}${errors.start ? ` ${styles.hasError}` : ''}`}
              value={start}
              onChange={(e) => { setStart(e.target.value); clearError('start'); }}
            />
            {errors.start && <p className={styles.errorMsg}>{errors.start}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>End Date & Time *</label>
            <input
              type="datetime-local"
              className={`${styles.input}${errors.end ? ` ${styles.hasError}` : ''}`}
              value={end}
              onChange={(e) => { setEnd(e.target.value); clearError('end'); }}
            />
            {errors.end && <p className={styles.errorMsg}>{errors.end}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Color</label>
            <div className={styles.colors}>
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.value}
                  className={`${styles.colorSwatch}${color === c.value ? ` ${styles.selected}` : ''}`}
                  style={{ backgroundColor: c.value }}
                  title={c.label}
                  onClick={() => setColor(c.value)}
                />
              ))}
            </div>
          </div>

        </div>
        
        <div className={`${styles.footer}${isEdit ? ` ${styles.withDelete}` : ''}`}>
          {isEdit && (
            <button className={styles.btnDelete} onClick={() => onDelete(event.id)}>
              <MdDeleteOutline size={16} />
              Delete
            </button>
          )}
          <div style={{ display: 'flex', gap: 8 }}>
            <button className={styles.btnCancel} onClick={onClose}>Cancel</button>
            <button
              className={styles.btnSave}
              style={{ backgroundColor: color }}
              onClick={handleSave}
            >
              Save
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EventModal;
