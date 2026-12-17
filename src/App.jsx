import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import ScheduleTabs from './components/ScheduleTabs';
import AddClassButton from './components/AddClassButton';
import Calendar from './components/Calendar';
import './App.css';

const INITIAL_LESSONS = [
  { id: 1, date: '2026-10-16', timeStart: '09:00', timeEnd: '10:30', title: 'Web-программирование', type: 'Лекция', room: 'Ауд. 301', color: 'blue', icon: 'bi-code-slash', status: 'now' },
  { id: 2, date: '2026-10-16', timeStart: '11:00', timeEnd: '12:30', title: 'Базы данных', type: 'Практика', room: 'Ауд. 405', color: 'green', icon: 'bi-database', status: 'start' },
  { id: 3, date: '2026-10-16', timeStart: '13:00', timeEnd: '14:00', title: 'Английский язык', type: 'Семинар', room: 'Ауд. 210', color: 'orange', icon: 'bi-translate', status: 'pending' },
  { id: 4, date: '2026-10-16', timeStart: '15:00', timeEnd: '16:30', title: 'Разработка интерфейсов', type: 'Лабораторная', room: 'Ауд. 301', color: 'red', icon: 'bi-window-sidebar', status: 'pending' },
  { id: 5, date: '2026-10-16', timeStart: '17:00', timeEnd: '18:00', title: 'Физическая культура', type: 'Практика', room: 'Стадион', color: 'purple', icon: 'bi-activity', status: 'pending' },
  { id: 6, date: '2026-10-17', timeStart: '10:00', timeEnd: '11:30', title: 'Алгоритмы и структуры данных', type: 'Лекция', room: 'Ауд. 204', color: 'blue', icon: 'bi-diagram-3', status: 'pending' },
];

const INITIAL_TASKS = [
  { id: 1, title: 'Подготовить отчёт по БД', priority: 'Высокий', priorityColor: 'red', date: '16 окт.', done: false },
  { id: 2, title: 'Прочитать главу 5 (React)', priority: 'Низкий', priorityColor: 'green', date: '16 окт.', done: true },
  { id: 3, title: 'Подготовить презентацию', priority: 'Средний', priorityColor: 'orange', date: '17 окт.', done: false },
  { id: 4, title: 'Сдать лабораторную работу', priority: 'Высокий', priorityColor: 'red', date: '18 окт.', done: false },
];

const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function formatDateRu(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return `${d} ${MONTHS_GEN[m - 1]} ${y}`;
}

function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lessons, setLessons] = useState(() => {
    const saved = localStorage.getItem('studyplan_react_v1');
    return saved ? JSON.parse(saved) : INITIAL_LESSONS;
  });
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [selectedDate, setSelectedDate] = useState('2026-10-16');
  const [activeTab, setActiveTab] = useState('today');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState('Лекция');
  const [formRoom, setFormRoom] = useState('Ауд. 301');
  const [formDate, setFormDate] = useState('2026-10-16');
  const [formStart, setFormStart] = useState('18:30');
  const [formEnd, setFormEnd] = useState('20:00');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    localStorage.setItem('studyplan_react_v1', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    document.title = `StudyPlan — ${formatDateRu(selectedDate)}`;
  }, [selectedDate]);
  const subjects = Array.from(new Set(lessons.map((l) => l.title)));
  const eventDates = Array.from(new Set(lessons.map((l) => l.date)));

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'today') setSelectedDate('2026-10-16');
    if (tab === 'tomorrow') setSelectedDate('2026-10-17');
  };

  const handleToggleLesson = (id) => {
    setLessons((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'done' ? 'pending' : 'done' }
          : item
      )
    );
  };

  const handleDeleteLesson = (id) => {
    setLessons((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const openModal = () => {
    setFormTitle('');
    setFormType('Лекция');
    setFormRoom('Ауд. 301');
    setFormDate(selectedDate);
    setFormStart('18:30');
    setFormEnd('20:00');
    setFormError('');
    setIsModalOpen(true);
  };

  const handleAddLesson = (e) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      setFormError('Введите название предмета');
      return;
    }
    if (formEnd <= formStart) {
      setFormError('Время окончания должно быть позже начала');
      return;
    }
    const palette = [
      { color: 'blue', icon: 'bi-code-slash' },
      { color: 'green', icon: 'bi-database' },
      { color: 'orange', icon: 'bi-translate' },
      { color: 'red', icon: 'bi-window-sidebar' },
      { color: 'purple', icon: 'bi-activity' },
    ];
    const picked = palette[lessons.length % palette.length];
    const newItem = {
      id: Date.now(),
      date: formDate,
      timeStart: formStart,
      timeEnd: formEnd,
      title: formTitle.trim(),
      type: formType,
      room: formRoom.trim() || 'Ауд. 101',
      color: picked.color,
      icon: picked.icon,
      status: 'pending',
    };
    setLessons((prev) => [...prev, newItem]);
    setSelectedDate(formDate);
    setIsModalOpen(false);
  };

  const visibleLessons = lessons
    .filter((item) =>
      activeTab === 'today' || activeTab === 'tomorrow'
        ? item.date === selectedDate
        : true
    )
    .filter((item) =>
      selectedSubject === 'all' ? true : item.title === selectedSubject
    )
    .filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.room.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.timeStart.localeCompare(b.timeStart));

  const totalCount = visibleLessons.length;
  const doneCount = visibleLessons.filter((l) => l.status === 'done').length;
  const leftCount = totalCount - doneCount;
  const totalMinutes = visibleLessons.reduce((acc, item) => {
    const [sh, sm] = item.timeStart.split(':').map(Number);
    const [eh, em] = item.timeEnd.split(':').map(Number);
    const diff = eh * 60 + em - (sh * 60 + sm);
    return diff > 0 ? acc + diff : acc;
  }, 0);
  const totalHours = Math.round((totalMinutes / 60) * 10) / 10;

  return (
    <div className="sp-app">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="sp-main">
        <header className="sp-topbar">
          <button
            type="button"
            className="sp-burger"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <i className="bi bi-list"></i>
          </button>

          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedSubject={selectedSubject}
            onSubjectChange={setSelectedSubject}
            subjects={subjects}
          />

          <div className="sp-topbar-right">
            <AddClassButton onClick={openModal} />
            <button type="button" className="sp-bell-btn">
              <i className="bi bi-bell"></i>
              <span className="sp-bell-badge">3</span>
            </button>
            <div className="sp-profile">
              <div className="sp-avatar">
                <i className="bi bi-person-fill"></i>
              </div>
              <div className="sp-profile-info">
                <div className="sp-profile-name">Кожевникова Ю.А.</div>
                <div className="sp-profile-role">Студент</div>
              </div>
            </div>
          </div>
        </header>
        <div className="sp-content-grid">
          <div className="sp-left-col">
            <ScheduleTabs
              activeTab={activeTab}
              onTabChange={handleTabChange}
              formattedDate={formatDateRu(selectedDate)}
              onPrevDate={() => setSelectedDate((d) => addDays(d, -1))}
              onNextDate={() => setSelectedDate((d) => addDays(d, 1))}
            />

            <div className="sp-lessons-list">
              {visibleLessons.length === 0 ? (
                <div className="sp-empty">
                  <i className="bi bi-calendar-x"></i>
                  <h3>Занятий не найдено</h3>
                  <p>Выберите другую дату или добавьте новое занятие.</p>
                </div>
              ) : (
                visibleLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`sp-lesson-card card-${lesson.color} ${
                      lesson.status === 'done' ? 'is-done' : ''
                    }`}
                  >
                    <div className="sp-lesson-time">
                      <div>{lesson.timeStart}</div>
                      <div>{lesson.timeEnd}</div>
                    </div>

                    <div className={`sp-lesson-icon icon-${lesson.color}`}>
                      <i className={`bi ${lesson.icon}`}></i>
                    </div>

                    <div className="sp-lesson-body">
                      <div className="sp-lesson-title">{lesson.title}</div>
                      <div className="sp-lesson-meta">
                        <span className={`sp-type-tag tag-${lesson.color}`}>
                          {lesson.type}
                        </span>
                        <span className="sp-room">
                          <i className="bi bi-geo-alt-fill"></i> {lesson.room}
                        </span>
                      </div>
                    </div>

                    <div className="sp-lesson-actions">
                      {lesson.status === 'now' && (
                        <button
                          type="button"
                          className="sp-pill-btn btn-now"
                          onClick={() => handleToggleLesson(lesson.id)}
                        >
                          Сейчас
                        </button>
                      )}
                      {lesson.status === 'start' && (
                        <button
                          type="button"
                          className="sp-pill-btn btn-start"
                          onClick={() => handleToggleLesson(lesson.id)}
                        >
                          <i className="bi bi-play-circle"></i> Начать
                        </button>
                      )}
                      {lesson.status === 'pending' && (
                        <button
                          type="button"
                          className="sp-pill-btn btn-mark"
                          onClick={() => handleToggleLesson(lesson.id)}
                        >
                          <i className="bi bi-check-circle"></i> Отметить
                        </button>
                      )}
                      {lesson.status === 'done' && (
                        <button
                          type="button"
                          className="sp-pill-btn btn-done"
                          onClick={() => handleToggleLesson(lesson.id)}
                        >
                          <i className="bi bi-check-circle-fill"></i> Выполнено
                        </button>
                      )}

                      <button
                        type="button"
                        className="sp-more-btn"
                        title="Удалить занятие"
                        onClick={() => handleDeleteLesson(lesson.id)}
                      >
                        <i className="bi bi-three-dots-vertical"></i>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="sp-stats-row">
              <div className="sp-stat-card">
                <div className="sp-stat-badge blue">
                  <i className="bi bi-journal-bookmark"></i>
                </div>
                <div>
                  <div className="sp-stat-val">{totalCount}</div>
                  <div className="sp-stat-lbl">Занятий сегодня</div>
                </div>
              </div>

              <div className="sp-stat-card">
                <div className="sp-stat-badge green">
                  <i className="bi bi-check-square"></i>
                </div>
                <div>
                  <div className="sp-stat-val">{doneCount}</div>
                  <div className="sp-stat-lbl">Выполнено</div>
                </div>
              </div>

              <div className="sp-stat-card">
                <div className="sp-stat-badge orange">
                  <i className="bi bi-clock"></i>
                </div>
                <div>
                  <div className="sp-stat-val">{leftCount}</div>
                  <div className="sp-stat-lbl">Осталось</div>
                </div>
              </div>

              <div className="sp-stat-card">
                <div className="sp-stat-badge purple">
                  <i className="bi bi-bar-chart-fill"></i>
                </div>
                <div>
                  <div className="sp-stat-val">{totalHours} ч</div>
                  <div className="sp-stat-lbl">Учебная нагрузка</div>
                </div>
              </div>
            </div>
          </div>

          <div className="sp-right-col">
            <Calendar
              selectedDate={selectedDate}
              onSelectDate={(iso) => {
                setSelectedDate(iso);
                setActiveTab('today');
              }}
              eventDates={eventDates}
            />

            <div className="sp-widget-card">
              <div className="sp-tasks-header">
                <h3>Ближайшие задачи</h3>
                <span className="sp-tasks-all">Все задачи &gt;</span>
              </div>

              <div className="sp-tasks-list">
                {tasks.map((task) => (
                  <label key={task.id} className="sp-task-item">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => handleToggleTask(task.id)}
                    />
                    <span className={`sp-task-text ${task.done ? 'done' : ''}`}>
                      {task.title}
                    </span>
                    <span className={`sp-prio prio-${task.priorityColor}`}>
                      {task.priority}
                    </span>
                    <span className="sp-task-date">{task.date}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="sp-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sp-modal-head">
              <h3>Добавить занятие</h3>
              <button type="button" onClick={() => setIsModalOpen(false)}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <form onSubmit={handleAddLesson}>
              <div className="sp-field">
                <label>Название предмета *</label>
                <input
                  type="text"
                  placeholder="Например: Проектирование интерфейсов"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                />
              </div>

              <div className="sp-field-row">
                <div className="sp-field">
                  <label>Тип занятия</label>
                  <select value={formType} onChange={(e) => setFormType(e.target.value)}>
                    <option value="Лекция">Лекция</option>
                    <option value="Практика">Практика</option>
                    <option value="Семинар">Семинар</option>
                    <option value="Лабораторная">Лабораторная</option>
                  </select>
                </div>
                <div className="sp-field">
                  <label>Аудитория</label>
                  <input
                    type="text"
                    value={formRoom}
                    onChange={(e) => setFormRoom(e.target.value)}
                  />
                </div>
              </div>

              <div className="sp-field-row three">
                <div className="sp-field">
                  <label>Дата</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                  />
                </div>
                <div className="sp-field">
                  <label>Начало</label>
                  <input
                    type="time"
                    value={formStart}
                    onChange={(e) => setFormStart(e.target.value)}
                  />
                </div>
                <div className="sp-field">
                  <label>Окончание</label>
                  <input
                    type="time"
                    value={formEnd}
                    onChange={(e) => setFormEnd(e.target.value)}
                  />
                </div>
              </div>

              {formError && <div className="sp-form-err">{formError}</div>}

              <div className="sp-modal-actions">
                <button
                  type="button"
                  className="sp-btn-cancel"
                  onClick={() => setIsModalOpen(false)}
                                >
                  Отмена
                </button>
                <button type="submit" className="sp-btn-submit">
                  Добавить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
