const fs = require('fs');

const file = fs.readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8'});

const lines = file.split('\r\n');

const byColumn = {};

lines.forEach((line, rowNum) => {
    line.split('').forEach((char, colNum) => {
        if (char == '#') {
            if (!byColumn[colNum]) byColumn[colNum] = [rowNum];
            else byColumn[colNum].push(rowNum);
        }
    });
});

let result = 0;

lines.forEach((line, rowNum) => {
    const lineTreesCols = [];
    line.split('').forEach((char, colNum) => {
        if (char == '#') {
            lineTreesCols.push(colNum);
        }
    });

    if (lineTreesCols.length >= 2) {
        for (let i = 0; i < lineTreesCols.length; i++) {
            const currentTreeCol = lineTreesCols[i];
            const remainingLineTreeCols = lineTreesCols.slice(i + 1);
            remainingLineTreeCols.forEach(remainingTreeCol => {
                const difference = remainingTreeCol - currentTreeCol;
                if (
                    byColumn[currentTreeCol].indexOf(rowNum + difference) >= 0 &&
                    byColumn[remainingTreeCol].indexOf(rowNum + difference) >= 0
                ) result++;
            });
        }
    }
});

console.log(result);