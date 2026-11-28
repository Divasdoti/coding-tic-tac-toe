import React from 'react';
import Square from './Square';
import './Board.css';

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

class Board extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      squares: Array(9).fill(null),
      xIsNext: true
    };
  }

  calculateWinner(squares) {
    for (const line of WINNING_LINES) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { player: squares[a], line };
      }
    }
    return null;
  }

  handleClick = (index) => {
    const { squares, xIsNext } = this.state;
    const winner = this.calculateWinner(squares);
    const isDraw = squares.every((square) => square !== null);

    if (squares[index] || winner || isDraw) {
      return;
    }

    const nextSquares = squares.slice();
    nextSquares[index] = xIsNext ? 'X' : 'O';

    this.setState({
      squares: nextSquares,
      xIsNext: !xIsNext
    });
  };

  resetGame = () => {
    this.setState({
      squares: Array(9).fill(null),
      xIsNext: true
    });
  };

  renderSquare(index, winningLine) {
    const value = this.state.squares[index];

    return (
      <Square
        key={index}
        value={value}
        onClick={() => this.handleClick(index)}
        disabled={Boolean(value) || Boolean(this.calculateWinner(this.state.squares)) ||
          this.state.squares.every((square) => square !== null)}
        isWinning={winningLine.includes(index)}
      />
    );
  }

  render() {
    const { squares, xIsNext } = this.state;
    const winner = this.calculateWinner(squares);
    const isDraw = !winner && squares.every((square) => square !== null);
    const winningLine = winner ? winner.line : [];

    let status = `Vez do jogador ${xIsNext ? 'X' : 'O'}`;
    if (winner) status = `🏆 Jogador ${winner.player} venceu!`;
    if (isDraw) status = '🤝 Deu velha! Empate.';

    return (
      <section className="game-card" aria-label="Jogo da velha">
        <div className={`status ${winner || isDraw ? 'status-finished' : ''}`} aria-live="polite">
          {!winner && !isDraw && <span className="status-dot" />}
          {status}
        </div>

        <div className="board" role="group" aria-label="Tabuleiro">
          {squares.map((_, index) => this.renderSquare(index, winningLine))}
        </div>

        <button className="reset-button" onClick={this.resetGame} type="button">
          <span aria-hidden="true">↻</span> Reiniciar partida
        </button>
      </section>
    );
  }
}

export default Board;