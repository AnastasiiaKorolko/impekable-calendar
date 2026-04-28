# Impekable Calendar

React calendar app — test task.

## Stack

- React 18
- react-big-calendar + DnD addon
- moment.js
- CSS Modules
- gh-pages

## Project Structure

```
src/
  index.js
  App.js
  App.module.css
  styles/
    global.css               ← CSS variables, reset
    calendar-overrides.css   ← react-big-calendar overrides
  components/
    Sidebar.js
    Sidebar.module.css
    Topbar.js
    Topbar.module.css
    CalendarPage.js
    CalendarPage.module.css
    EventModal.js
    EventModal.module.css
```

## Features

- Month / Week / Day / Agenda views
- Add / Edit / Delete events
- Color picker (8 colors)
- Drag & drop + resize
- Custom validation (no HTML5 validation):
  - All fields required
  - Past dates blocked
  - Max 30 characters for event name
- Navigate months/weeks/days
- Click day → drill down to Day view

## Local setup

```bash
npm install
npm start
```


2. Push to GitHub:
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/impekable-calendar.git
git push -u origin main
```

3. Deploy:
```bash
npm run deploy
```
