import React from 'react';

export default function AddClassButton({ onClick }) {
  return (
    <button type="button" className="sp-add-btn" onClick={onClick}>
      <i className="bi bi-plus-lg"></i>
      <span>Добавить занятие</span>
    </button>
  );
}
