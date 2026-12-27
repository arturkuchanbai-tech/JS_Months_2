const numbers = [0, 3, 0, 12, 5, 0, 1]
const result = [];
const grades10 = [10, 8, 6, 8, 9, 3, 7, 8];
const grades5 = [];
const words = [];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== 0) {
        result.push(numbers[i]);
    }
}

for (let i = 0; i < grades10.length; i++) {

    let newGrade = Math.ceil(grades10[i] / 2);

    grades5.push(newGrade);
}

for (let i = 0; i < grades5.length; i++) {
    let grade = grades5[i];

    if (grade === 5) {
        words.push("Отлично");
    } else if (grade === 4) {
        words.push("Хорошо");
    } else if (grade === 3) {
        words.push("Удовлетворительно");
    } else if (grade === 2) {
        words.push("Неудовлетворительно");
    } else if (grade === 1) {
        words.push("Очень плохо");
    } else {
        words.push("Неизвестная оценка");
    }
}
console.log('Задание_1 ', result);
console.log('Задание_2 ', grades5);
console.log('Задание_3 ', words);