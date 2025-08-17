//Problem 1: Reverse a String
//Write a function that takes a string and returns it reversed.
const reverseString = (string) => {
    let reverse = ''
    for (let i = string.length - 1; i >= 0; i--) {
        reverse = reverse + string[i]
    }
    return reverse
}
console.log(reverseString('abcdef'));




// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
const vowels = ['a', 'e', 'i', 'o', 'u']
const countVowels = (string) => {
    let count = 0
    for (let i = 0; i < string.length; i++) {
        if (vowels.includes(string[i])) count++
    }
    return count
}

console.log(countVowels('programming'));




// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).
const checkPalindrome = (string) => {
    const reversedString = reverseString(string)
    return string === reversedString
}

console.log(checkPalindrome('madam'));
console.log(checkPalindrome('hello'));



// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
const findMax = (numbers) => {
    let max = 0
    for (const number of numbers) {
        if (number > max) max = number
    }
    return max
}
console.log(findMax([5, 1, 9, 3]));




// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.
const removeDuplicate = (numbers) => {
    const unique = []
    for (const number of numbers) {
        if (!unique.includes(number)) unique.push(number)
    }
    return unique
}
console.log(removeDuplicate([1, 2, 2, 3, 4, 4]));




// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.
const sumOfNumbers = (numbers) => {
    let sum = 0
    for (const number of numbers) {
        sum += number
    }
    return sum
}
console.log(sumOfNumbers([1, 2, 3, 4]))




// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.
const findEvenNumbers = (numbers) => {
    const evenNumbers = []
    for (const number of numbers) {
        if (number % 2 === 0) evenNumbers.push(number)
    }
    return evenNumbers
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));




// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.
const capitalizedWords = (string) => {
    const words = string.split(' ')
    const capitalizedWords = []
    for (const word of words) {
        const capitalizedWord = word[0].toUpperCase() + word.slice(1)
        capitalizedWords.push(capitalizedWord)
    }
    return capitalizedWords.join(' ')
}

console.log(capitalizedWords('hello world'));



// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.
const factorial = (number) => {
    let factorialValue = number
    for (let i = number - 1; i > 0; i--) {
        factorialValue *= i
    }
    return factorialValue
}
console.log(factorial(5));


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.
const pingPong = () => {
    for (let i = 1; i < 21; i++) {
        if (i % 3 === 0) {
            if (i % 5 === 0) {
                console.log('PingPong');
            } else {
                console.log('Ping');
            }
        } else if (i % 5 === 0) {
            console.log('Pong');
        } else {
            console.log(i);
        }
    }
}
pingPong()