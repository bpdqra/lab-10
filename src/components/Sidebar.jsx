import React from 'react';

const navItems = [
  { id: 'home', label: 'Главная', icon: 'bi-house-door-fill' },
  { id: 'schedule', label: 'Расписание', icon: 'bi-calendar2-week' },
  { id: 'tasks', label: 'Задачи', icon: 'bi-check2-square' },
  { id: 'subjects', label: 'Предметы', icon: 'bi-book' },
  { id: 'notes', label: 'Заметки', icon: 'bi-sticky' },
  { id: 'stats', label: 'Статистика', icon: 'bi-bar-chart-line' },
  { id: 'settings', label: 'Настройки', icon: 'bi-gear' },
];

export default function Sidebar({ activeSection, onSelectSection, isOpen, onClose }) {
  return (
    <aside className={`sp-sidebar ${isOpen ? 'open' : ''}`}>
      <div>
        <div className="sp-brand">
          <div className="sp-brand-logo">
            <i className="bi bi-mortarboard-fill"></i>
          </div>
          <div>
            <div className="sp-brand-title">StudyPlan</div>
            <div className="sp-brand-sub">Планировщик учебного дня</div>
          </div>
        </div>

        <nav className="sp-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sp-nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => {
                onSelectSection(item.id);
                if (onClose) onClose();
              }}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
