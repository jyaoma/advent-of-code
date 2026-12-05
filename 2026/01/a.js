const fs = require('fs');

const file = fs.readFileSync(`${__dirname}/input.txt`, { encoding: 'utf-8'});

const lines = file.split('\r\n');

const result = {};

lines.forEach(line => {
    if (!result[line]) {
        result[line] = 0;
    }
    result[line]++;
});

let first;
let second;
let third;

Object.keys(result).forEach(k => {
    const val = result[k];
    if (!first || val > result[first]) {
        third = second;
        second = first;
        first = k;
    } else if (!second || val > result[second]) {
        third = second;
        second = k;
    } else if (!third || val > result[third]) {
        third = k;
    }
});

// console.log(result);
// console.log(Object.keys(result));

console.log(first * second * third);