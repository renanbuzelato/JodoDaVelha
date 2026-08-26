import React from 'react';

export default function Square({valor, onSquareClick}){
        return(
                <button className="square" onClick={onSquareClick}> {valor} </button>
        )        
    }