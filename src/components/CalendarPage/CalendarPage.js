import React, { useState, useCallback, useMemo } from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import moment from 'moment';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';
import '../../styles/calendar-overrides.css';

import styles from './CalendarPage.module.css';
import EventModal from '../EventModal/EventModal';

const localizer  = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

let nextId = 1;

const INITIAL_EVENTS = [
  {
    id: nextId++,
    title: 'Event name',
    start: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1, 10, 0),
    end:   new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1, 11, 0),
    color: '#4a90d9',
  },
  {
    id: nextId++,
    title: 'Event name',
    start: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3, 14, 0),
    end:   new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3, 15, 30),
    color: '#27ae60',
  },
  {
    id: nextId++,
    title: 'Event name',
    start: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3, 14, 0),
    end:   new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3, 15, 0),
    color: '#e74c3c',
  },
];

const VIEWS = [
  { key: Views.MONTH,  label: 'Month'  },
  { key: Views.WEEK,   label: 'Week'   },
  { key: Views.DAY,    label: 'Day'    },
  { key: Views.AGENDA, label: 'Agenda' },
];

const CalendarPage = () => {
  const [events,      setEvents]      = useState(INITIAL_EVENTS);
  const [currentView, setCurrentView] = useState(Views.MONTH);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modal,       setModal]       = useState(null);

  /* ── Navigation label ── */
  const navLabel = useMemo(() => {
    if (currentView === Views.MONTH)  return moment(currentDate).format('MMMM YYYY');
    if (currentView === Views.DAY)    return moment(currentDate).format('dddd MMMM D');
    if (currentView === Views.WEEK) {
      const s = moment(currentDate).startOf('week');
      const e = moment(currentDate).endOf('week');
      return s.month() === e.month()
        ? `${s.format('MMM D')} – ${e.format('D, YYYY')}`
        : `${s.format('MMM D')} – ${e.format('MMM D, YYYY')}`;
    }
    return moment(currentDate).format('MMMM YYYY');
  }, [currentDate, currentView]);

  const navigate = (dir) => {
    setCurrentDate((prev) => {
      const d = new Date(prev);
      if (currentView === Views.MONTH)  d.setMonth(d.getMonth()   + dir);
      else if (currentView === Views.WEEK) d.setDate(d.getDate()  + dir * 7);
      else                                 d.setDate(d.getDate()  + dir);
      return d;
    });
  };

  const handleSelectSlot = useCallback(({ start }) => {
    setModal({ type: 'add', slotStart: start });
  }, []);

  const handleSelectEvent = useCallback((event) => {
    setModal({ type: 'edit', event });
  }, []);

  const handleSave = useCallback((data) => {
    if (modal.type === 'add') {
      setEvents((prev) => [...prev, { ...data, id: nextId++ }]);
    } else {
      setEvents((prev) => prev.map((e) => (e.id === data.id ? data : e)));
    }
    setModal(null);
  }, [modal]);

  const handleDelete = useCallback((id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setModal(null);
  }, []);

  const onEventDrop = useCallback(({ event, start, end, allDay }) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === event.id ? { ...e, start, end, allDay: allDay || false } : e))
    );
  }, []);

  const onEventResize = useCallback(({ event, start, end }) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === event.id ? { ...e, start, end } : e))
    );
  }, []);

  const handleDrillDown = useCallback((date) => {
    setCurrentDate(date);
    setCurrentView(Views.DAY);
  }, []);

  const eventPropGetter = useCallback((event) => ({
    style: {
      backgroundColor: event.color || '#4a90d9',
      borderRadius: '4px',
      border: 'none',
      color: '#ffffff',
      fontSize: '12px',
      fontWeight: 500,
    },
  }), []);

  return (
    <div className={styles.page}>
      <h2 className={styles.pageTitle}>Calendar</h2>

      <div className={styles.card}>

        <div className={styles.toolbar}>

          <div className={styles.toolbarLeft}>
            <span className={styles.toolbarLabel}>Calendar View</span>
            <button className={`${styles.btn} ${styles.btnNav}`} onClick={() => setCurrentDate(new Date())}>Today</button>
            <button className={`${styles.btn} ${styles.btnNav}`} onClick={() => navigate(-1)}>‹ Back</button>
            <button className={`${styles.btn} ${styles.btnNav}`} onClick={() => navigate(1)}>Next ›</button>
            <span className={styles.navLabel}>{navLabel}</span>
          </div>

          <div className={styles.toolbarRight}>
            {VIEWS.map(({ key, label }) => (
              <button
                key={key}
                className={`${styles.btn} ${styles.btnView}${currentView === key ? ` ${styles.active}` : ''}`}
                onClick={() => setCurrentView(key)}
              >
                {label}
              </button>
            ))}
            <button
              className={`${styles.btn} ${styles.btnAdd}`}
              onClick={() => setModal({ type: 'add', slotStart: new Date() })}
            >
              + Add Event
            </button>
          </div>

        </div>

        <div className={styles.calendarWrap}>
          <DnDCalendar
            localizer={localizer}
            events={events}
            view={currentView}
            date={currentDate}
            onView={setCurrentView}
            onNavigate={setCurrentDate}
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectEvent}
            onEventDrop={onEventDrop}
            onEventResize={onEventResize}
            onDrillDown={handleDrillDown}
            eventPropGetter={eventPropGetter}
            selectable
            resizable
            popup
            showMultiDayTimes
            step={60}
            timeslots={1}
            style={{ height: '100%' }}
          />
        </div>

      </div>

      {modal && (
        <EventModal
          event={modal.type === 'edit' ? modal.event : null}
          slotStart={modal.slotStart}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
};

export default CalendarPage;
