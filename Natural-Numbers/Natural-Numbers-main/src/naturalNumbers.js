//Write a program to print natural numbers in react js

import React from "react";

function naturalNumbers() {
    const numbers = [];
    for (let i = 1; i <= 10; i++) {
        numbers.push(i);
    }

    return (
        <div>
            <h2>Natural No.</h2>
            <ul>
                {numbers.map((num) => (
                    <li key={num}>{num}</li>
                ))}
            </ul>
        </div>
    );
}

export default naturalNumbers;