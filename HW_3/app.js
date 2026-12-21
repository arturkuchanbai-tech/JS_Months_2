let temperature = 27;
let cardType = 'ЗОЛОТО';
let liters = 10;
let points;
let clientType = 'студент';
let price;
let rating = 5;
let age = 22;
let pensionCertificate = null;
let studentCard = 'Студенческий билет';


if (temperature < -10) {
    console.log('Морозно');
} else if (temperature <= 0) {
    console.log('Очень холодно');
} else if (temperature <= 10) {
    console.log('Холодно');
} else if (temperature <= 20) {
    console.log('Прохладно');
} else if (temperature <= 25) {
    console.log('Умеренно');
} else if (temperature <= 32) {
    console.log('Тепло');
} else {
    console.log('Жарко');
}



if (cardType === 'СЕРЕБРО') {
    points = liters * 0.5;
} else if (cardType === 'ЗОЛОТО') {
    points = liters * 0.75;
} else if (cardType === 'ПЛАТИНА') {
    points = liters * 1;
} else {
    points = 0;
    console.log('Неизвестный тип карты');
}

console.log('Количество баллов:', points);


switch (cardType) {
    case 'СЕРЕБРО':
        points = liters * 0.5;
        break;

    case 'ЗОЛОТО':
        points = liters * 0.75;
        break;

    case 'ПЛАТИНА':
        points = liters * 1;
        break;

    default:
        points = 0;
        console.log('Неизвестный тип карты');
}

console.log('Количество баллов:', points);


if (clientType === 'ребенок') {
    price = 250;
} else if (clientType === 'взрослый') {
    price = 500;
} else if (clientType === 'студент') {
    price = 300;
} else if (clientType === 'пенсионер') {
    price = 150;
} else {
    price = 0;
    console.log('Неизвестный тип клиента');
}

console.log('Стоимость билета:', price, 'сом');


switch (clientType) {
    case 'ребенок':
        price = 250;
        break;

    case 'взрослый':
        price = 500;
        break;

    case 'студент':
        price = 300;
        break;

    case 'пенсионер':
        price = 150;
        break;

    default:
        price = 0;
        console.log('Неизвестный тип клиента');
}

console.log('Стоимость билета:', price, 'сом');


if (age >= 0 && age <= 12) {
    price = 250;
    console.log('Детский билет');

} else if (studentCard !== null && age >= 18 && age <= 35) {
    price = 300;
    console.log('Студенческий билет');

} else if (pensionCertificate !== null && age >= 65) {
    price = 150;
    console.log('Пенсионный билет');

} else {
    price = 500;
    console.log('Взрослый билет');
}

console.log('Стоимость билета:', price, 'сом');


if (rating === 5) {
    console.log('Отличный фильм');
    console.log('⭐⭐⭐⭐⭐');

} else if (rating === 4) {
    console.log('Хороший фильм');
    console.log('⭐⭐⭐⭐');

} else if (rating === 3) {
    console.log('Нормальный фильм');
    console.log('⭐⭐⭐');

} else if (rating === 2) {
    console.log('Плохой фильм');
    console.log('⭐⭐');

} else if (rating === 1) {
    console.log('Очень плохой фильм');
    console.log('⭐');

} else {
    console.log('Неверная оценка');
}


switch (rating) {
    case 5:
        console.log('Отличный фильм');
        console.log('⭐⭐⭐⭐⭐');
        break;

    case 4:
        console.log('Хороший фильм');
        console.log('⭐⭐⭐⭐');
        break;

    case 3:
        console.log('Нормальный фильм');
        console.log('⭐⭐⭐');
        break;

    case 2:
        console.log('Плохой фильм');
        console.log('⭐⭐');
        break;

    case 1:
        console.log('Очень плохой фильм');
        console.log('⭐');
        break;

    default:
        console.log('Неверная оценка');
}