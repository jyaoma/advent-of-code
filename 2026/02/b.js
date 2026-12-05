const fs = require('fs');

const file = fs.readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8'});

const letters = file.split('');

const reverse = ['r', 'v', 'b', 'g', 'y', 'o'];

letters.sort((a, b) => reverse.indexOf(a) - reverse.indexOf(b));

const colors = ['r', 'o', 'y', 'g', 'b', 'v'];

let currentLetter = 'r';
let result = 0;

letters.forEach(letter => {
    const currentLetterIndex = colors.indexOf(currentLetter);
    const letterIndex = colors.indexOf(letter);

    result += letterIndex - currentLetterIndex;
    if (letterIndex <= currentLetterIndex) result += 6;

    currentLetter = letter;
});

console.log(result);