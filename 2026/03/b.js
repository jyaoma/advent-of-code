const fs = require('fs');

const file = fs.readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8'});

const lines = file.split('\r\n');

const maxHeight = lines.length;
const maxWidth = lines[0].length;
const maxSize = Math.min(maxHeight, maxWidth);

let result = 0;

for (let squareSize = 2; squareSize <= maxSize; squareSize++) {
    for (let lineNum = 0; lineNum < lines.length - squareSize + 1; lineNum++) {
        for (let colNum = 0; colNum < maxWidth - squareSize + 1; colNum++) {
            for (let offset = 0; offset < squareSize - 1; offset++) {
                if (
                    lines[lineNum][colNum + offset] === '#' &&
                    lines[lineNum + offset][colNum + squareSize - 1] === '#' &&
                    lines[lineNum + squareSize - 1 - offset][colNum] === '#' &&
                    lines[lineNum + squareSize - 1][colNum + squareSize - 1 - offset] === '#'
                ) result++;
            }
        }
    }
}

console.log(result);