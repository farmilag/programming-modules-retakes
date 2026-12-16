import { formatPrice, clamp, logMessage, repeat, describeUser, returnUndefined } from "./functions.js";
import { createBook, markAsRead, getBookInfo, countReadBooks } from "./library.js";

let studentName: string = "Анна";
let studentAge: number = 20;
let isEnrolled: boolean = true;
let middleName: null = null;
let hobby: undefined = undefined;

let city = "Санкт-Петербург"; // string
let population = 5_600_000; // number
let isCapital = false; // boolean
let userName: string | null = null;

console.log({ studentName, studentAge, isEnrolled, middleName, hobby, city, population, isCapital, userName });
console.log(formatPrice(1234.5));
console.log(clamp(15, 0, 10));
logMessage("Привет");
console.log(repeat("abc"), repeat("!", 3));
console.log(describeUser("Иван"), describeUser("Иван", 25));
console.log(returnUndefined());

const books = [
  createBook("1984", "Джордж Оруэлл", 1949),
  createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
  createBook("Преступление и наказание", "Фёдор Достоевский", 1866),
].map((book, index) => index === 1 ? book : markAsRead(book));

books.forEach(book => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);
