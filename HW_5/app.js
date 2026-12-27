const cards = [
    "46782346",
    "45781218",
    "79874568",
    "12157845",
    "36151845",
    "41250895",
    "41201961",
]
let visaCount = 0;
for (let i = 0; i < cards.length; i++) {
    if (cards[i][0] === "4") {
        visaCount++;
    }
}

const birthYears = [
    2005,
    2016,
    2012,
    2018,
    2021,
    2018,
    2014,
    2019,
    2017,
    2020
];

const currentYear = 2026;
let childrenCount = 0;

for (let i = 0; i < birthYears.length; i++) {
    let age = currentYear - birthYears[i];
    if (age >= 6 && age <= 11) {
        childrenCount++;
    }
}

const inns = [
    "01212201212345",
    "11212201212345",
    "21212201212345",
    "11212201212345",
    "11212201212345",
    "01212201212345",
    "21212201212345"
];

const statistics = {
    companies: 0,
    women: 0,
    men: 0
};

for (let i = 0; i < inns.length; i++) {
    let firstDigit = inns[i][0];
    if (firstDigit === "0") {
        statistics.companies++;
    } else if (firstDigit === "1") {
        statistics.women++;
    } else if (firstDigit === "2") {
        statistics.men++;
    }
}
console.log('Карт VISA ' + visaCount + 'из' + cards.length)
console.log(childrenCount + ' детей из ' + birthYears.length +' получат подарки на НГ.')
console.log("Статистика ИНН:", statistics)