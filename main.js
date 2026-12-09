// 1. Оголошення значень різних типів
console.log("=== 1. Типи даних ===");
const num = 42;
const str = "Привіт, JavaScript";
const bool = true;
const arr = new Array(1, 2, 3);
const user = { name: "Олена", age: 25 };

console.log("Число:", num, "| Тип:", typeof num);
console.log("Рядок:", str, "| Тип:", typeof str);
console.log("Boolean:", bool, "| Тип:", typeof bool);
console.log("Масив:", arr, "| Тип:", typeof arr, "| Array.isArray:", Array.isArray(arr));
console.log("Об'єкт:", user, "| Тип:", typeof user);

// 2. Порівняння повторного присвоєння (зміна прив'язки) та мутації об'єкта
console.log("\n=== 2. Переприсвоєння vs Мутація ===");

// Зміна прив'язки примітивної змінної (оголошеної через let)
let count = 10;
console.log("Примітив до переприсвоєння:", count);
count = 20;
console.log("Примітив після переприсвоєння:", count);

// Зміна властивості (мутація) об'єкта, оголошеного через const
const profile = { username: "coder_ua", level: 1 };
console.log("Об'єкт до мутації:", profile);
profile.level = 2; // Дозволено, оскільки змінюється вміст об'єкта, а не посилання на нього
console.log("Об'єкт після мутації:", profile);

// 3. Форматування числа
console.log("\n=== 3. Форматування числа ===");
const price = 19.5;
const formattedPrice = price.toFixed(2);
console.log("Результат toFixed(2):", formattedPrice, "| Тип:", typeof formattedPrice);

// 4. Числові граничні випадки
console.log("\n=== 4. Числові граничні випадки ===");
const invalidNumber = Number("не_число");
console.log("Результат перетворення:", invalidNumber);
console.log("Перевірка Number.isNaN:", Number.isNaN(invalidNumber));

/*
 * Чому додавання Number і BigInt заборонене в JavaScript:
 * У стандарті ECMAScript змішування типів Number та BigInt в арифметичних операціях (наприклад, 10 + 10n)
 * викидає виняток TypeError. Це зроблено навмисно, щоб уникнути неявної втрати точності:
 * BigInt може зберігати довільно великі цілі числа, які виходять за межі безпечного діапазону Number
 * (Number.MAX_SAFE_INTEGER), а Number працює з числами з плаваючою комою.
 * Автоматичне приведення будь-якого з цих типів до іншого призвело б до спотворення даних.
 */

// 5. Арифметика BigInt
console.log("\n=== 5. Арифметика BigInt ===");
const bigValue = 123n;
const bigResult = bigValue + 1n;
console.log("Результат операції BigInt:", bigResult);
