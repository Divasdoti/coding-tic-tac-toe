import React from 'react';
import './Square.css';

class Square extends React.Component {
  render() {
    const { value, onClick, disabled, isWinning } = this.props;
    const classNames = [
      'square',
      value ? `square-${value.toLowerCase()}` : '',
      isWinning ? 'square-winning' : ''
    ].filter(Boolean).join(' ');

    return (
      <button
        type="button"
        className={classNames}
        onClick={onClick}
        disabled={disabled}
        aria-label={value ? `Casa com ${value}` : 'Casa vazia'}
      >
        {value && <span className="square-mark">{value}</span>}
      </button>
    );
  }
}

export default Square;