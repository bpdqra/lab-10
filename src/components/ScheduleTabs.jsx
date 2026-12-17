import React from 'react';

const tabs = [
  { id: 'today', label: 'Сегодня' },
  { id: 'tomorrow', label: 'Завтра' },
  { id: 'week', label: 'Неделя' },
  { id: 'month', label: 'Месяц' },
];

export default function ScheduleTabs({
  activeTab,
  onTabChange,
  formattedDate,
  onPrevDate,
  onNextDate,
}) {
  return (
    <div className="sp-schedule-bar">
      <div className="sp-tabs-group">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`sp-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="sp-date-nav">
        <button
          type="button"
          className="sp-date-arrow"
          onClick={onPrevDate}
          title="Предыдущий день"
        >
          <i className="bi bi-chevron-left"></i>
        </button>

        <div className="sp-date-display">
          <i className="bi bi-calendar3"></i>
          <span>{formattedDate}</span>
        </div>

        <button
          type="button"
          className="sp-date-arrow"
          onClick={onNextDate}
          title="Следующий день"
        >
          <i className="bi bi-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}