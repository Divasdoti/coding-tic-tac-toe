import React from 'react';
import Board from './Board';
import './App.css';

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <div className="brand-icon" aria-hidden="true">
          <span>X</span><span>O</span><span>O</span><span>X</span>
        </div>
        <h1>Jogo da <span>Velha</span></h1>
      </header>

      <Board />

      <footer className="app-footer">Feito com React · Divirta-se!</footer>
    </main>
  );
}

export default App;