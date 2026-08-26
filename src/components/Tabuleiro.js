import { useState } from 'react';
import Square from './Square';

export default function Tabuleiro({ xIsNext, squares, onPlay}) {

    function handleClick(i) {
        if (squares[i] || calculaVencedor(squares))
        {  return; }            
        
        const nextSquares = squares.slice();
        if(xIsNext) {
            nextSquares[i] = "X";
        } else {
            nextSquares[i] = "O";
        }
        onPlay(nextSquares);
    }
    const vencedor = calculaVencedor(squares);
    let status;
    if (vencedor) {
        status = "Vencedor: " + vencedor;
    } else {
        status = "Próximo jogador: " + (xIsNext ? "X" : "O");
    }
    
    return (
        <>
        <div className="status">{status}</div>
        <div>
            <Square valor={squares[0]} onSquareClick={() => handleClick(0)} />
            <Square valor={squares[1]} onSquareClick={() => handleClick(1)} />
            <Square valor={squares[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div>
            <Square valor={squares[3]} onSquareClick={() => handleClick(3)} />
            <Square valor={squares[4]} onSquareClick={() => handleClick(4)} />
            <Square valor={squares[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div>
            <Square valor={squares[6]} onSquareClick={() => handleClick(6)} />
            <Square valor={squares[7]} onSquareClick={() => handleClick(7)} />
            <Square valor={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>
        </>
    )
}

function calculaVencedor(squares) {
    const lines = [ [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
                    [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6] ];
    
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}