const fs = require('fs');
const raw = fs.readFileSync('./input.txt', 'utf8');

const isIncreasing = (a, b) => a < b;
const isValid = report => {
	const direction = isIncreasing(report[0], report[1]);
	for (let i = 1; i < report.length; i++) {
		if (report[i] === report [i - 1]) return false;
		if (isIncreasing(report[i - 1], report [i]) !== direction) return false;
		if (Math.abs(report[i - 1] - report [i]) > 3) return false;
	}
	return true;
}
const solution = data => {
	const reports = data.trim().split('\n').map(line => line.split(' ').map(Number));
	return reports.filter(isValid).length;
}

console.log(solution(raw));
