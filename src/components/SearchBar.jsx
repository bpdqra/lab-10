import React from 'react';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedSubject,
  onSubjectChange,
  subjects,
}) {
  return (
    <div className="sp-search-bar">
      <div className="sp-search-input-wrap">
        <i className="bi bi-search"></i>
        <input
          type="text"
          className="sp-search-input"
          placeholder="Поиск по занятиям, задачам, заметкам..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="sp-search-clear"
            onClick={() => onSearchChange('')}
            aria-label="Очистить поиск"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>

      <div className="sp-subject-select-wrap">
        <i className="bi bi-book"></i>
        <select
          className="sp-subject-select"
          value={selectedSubject}
          onChange={(e) => onSubjectChange(e.target.value)}
        >
          <option value="all">Все предметы</option>
          {subjects.map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
