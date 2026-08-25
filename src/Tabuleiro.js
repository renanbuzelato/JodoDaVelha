import { useState } from 'react';
import './App.css';

    function Square({valor, onSquareClick}){
        return(
                <button className="square" onClick={onSquareClick}> {valor} </button>
        )        
    }
export default function Tabuleiro() {
    const [xIsNext, setXIsNext] = useState(true);
    const [squares, setSquares] = useState(Array(9).fill(null));

    function handleClick(i) {
        if (squares[i] || calculaVencedor(squares))
        {  return; }            
        
        const nextSquares = squares.slice();
        if(xIsNext) {
            nextSquares[i] = "X";
        } else {
            nextSquares[i] = "0";
        }
        onPlay(nextSquares);
    }
    const vencedor = calculaVencedor(squares);
    let status;
    if (vencedor) {
        status = "Vencedor: " + vencedor;
    } else {
        status = "Próximo jogador: " + (xIsNext ? "X" : "0");
    }
    
    return (
        <>
        <div className="status">{status}</div>
        <div>
            <Square valor={Square[0]} onSquareClick={() => handleClick(0)} />
            <Square valor={Square[1]} onSquareClick={() => handleClick(1)} />
            <Square valor={Square[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div>
            <Square valor={Square[3]} onSquareClick={() => handleClick(3)} />
            <Square valor={Square[4]} onSquareClick={() => handleClick(4)} />
            <Square valor={Square[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div>
            <Square valor={Square[6]} onSquareClick={() => handleClick(6)} />
            <Square valor={Square[7]} onSquareClick={() => handleClick(7)} />
            <Square valor={Square[8]} onSquareClick={() => handleClick(8)} />
        </div>
        </>
    )
}

export default function Game() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);
    const xIsNext = currentMove % 2 ===0;
    const currentSquares = history[currentMove];

    function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    }

    function jumpTo(nextMove){
        setCurrentMove(nextMove);
    }

    const moves = history.map((squares, move) => {
        let description;
        if (move > 0){
            description = 'Vai para o movimento #'+move;
        }else{
            description = 'Vai para o início do jogo';
        }
        return(
            <li key={move}>
                <button onClick={() => jumpTo(move)}>{description}</button>
            </li>
        );
    });
    return (
        <div className="game">
            <div className="game-board">
                <Tabuleiro xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
            </div>
            <div className="game-info">
                <ol>{move}</ol>
            </div>
        </div>
    );
}

function calculaVencedor(squares) {
    const lines = [ [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
                    [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6] ];
    
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && square[a] === squares[b] ===squares[c]) {
            return squares[a];
        }
    }
    return null;
}