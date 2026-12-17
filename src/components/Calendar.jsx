import React, { useState, useEffect } from 'react';

const MONTHS = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function Calendar({ selectedDate, onSelectDate, eventDates = [] }) {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(9); // Октябрь (0-индексация)

  useEffect(() => {
    const [y, m] = selectedDate.split('-').map(Number);
    if (y && m) {
      setViewYear(y);
      setViewMonth(m - 1);
    }
  }, [selectedDate]);

  const firstDay = new Date(viewYear, viewMonth, 1);
  // Преобразуем воскресенье (0) в 6, а понедельник (1) в 0
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells = [];

  // Дни предыдущего месяца
  for (let i = startOffset - 1; i >= 0; i--) {
    cells.push({
      day: daysInPrevMonth - i,
      currentMonth: false,
      iso: null,
    });
  }

  // Дни текущего месяца
  for (let d = 1; d <= daysInMonth; d++) {
    const mStr = String(viewMonth + 1).padStart(2, '0');
    const dStr = String(d).padStart(2, '0');
    cells.push({
      day: d,
      currentMonth: true,
      iso: `${viewYear}-${mStr}-${dStr}`,
    });
  }

  // Добиваем сетку до 35 или 42 ячеек
  while (cells.length % 7 !== 0) {
    cells.push({
      day: cells.length - (startOffset + daysInMonth) + 1,
      currentMonth: false,
      iso: null,
    });
  }

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="sp-widget-card">
      <div className="sp-calendar-header">
        <h3>Календарь</h3>
        <div className="sp-calendar-nav">
          <button type="button" onClick={handlePrevMonth} title="Предыдущий месяц">
            <i className="bi bi-chevron-left"></i>
          </button>
          <span>
            {MONTHS[viewMonth]} {viewYear}
          </span>
          <button type="button" onClick={handleNextMonth} title="Следующий месяц">
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>

      <div className="sp-calendar-weekdays">
        {WEEK_DAYS.map((wd) => (
          <div key={wd} className="sp-weekday">
            {wd}
          </div>
        ))}
      </div>

      <div className="sp-calendar-grid">
        {cells.map((cell, idx) => {
          const isSelected = cell.iso === selectedDate;
          const hasEvents = cell.iso && eventDates.includes(cell.iso);
          return (
            <button
              key={idx}
              type="button"
              disabled={!cell.currentMonth}
              className={`sp-cal-day ${!cell.currentMonth ? 'muted' : ''} ${
                isSelected ? 'selected' : ''
              }`}
              onClick={() => cell.iso && onSelectDate(cell.iso)}
            >
              <span>{cell.day}</span>
              {hasEvents && !isSelected && <span className="sp-cal-dot"></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
