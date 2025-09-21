let numbers = [2, 4, 2, 5, 6, 4, 7]
let unique = []
for (let i = 0; i < numbers.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < unique.length; j++) {
        if (numbers[i]===unique[j]){

            isDuplicate = true;
        break
     }
     }
     if(! isDuplicate){
        unique.push(numbers[i]);
     }
}
document.write("Original array: " + numbers + "<br>");
document.write("Unique array: " + unique);
let vowels = ['a', 'b', 'e', 'a', 'i', 'o', 'u', 'a'];
let countA = 0;
let countE = 0;
let countI = 0;
let countO = 0;
let countU = 0;
for (let i = 0; i < vowels.length; i++) {
    if (vowels[i] === 'a') {
        countA++;
    } else if (vowels[i] === 'e') {
        countE++;
    } else if (vowels[i] === 'i') {
        countI++;
    } else if (vowels[i] === 'o') {
        countO++;
    } else if (vowels[i] === 'u') {
        countU++;
    }
}
document.write("a = " + countA + "<br>");
document.write("e = " + countE + "<br>");
document.write("i = " + countI + "<br>");
document.write("o = " + countO + "<br>");
document.write("u = " + countU + "<br>");
let number = [1, 2, 3, 4, 5, 6, 7, 8];
let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < numbers.length; i++) {
    if (number[i] % 2 === 0) {
        evenCount++;
    } else {
        oddCount++;
    }
}
document.write("Even numbers = " + evenCount + "<br>");
document.write("Odd numbers = " + oddCount);

let frequency = [1, 2, 2, 3, 4, 3, 3, 5];
let counts1 = 0, counts2 = 0, counts3 = 0, counts4 = 0, counts5 = 0;
for (let i = 0; i < frequency.length; i++) {
    if (frequency[i] === 1) {
        counts1++;
    } else if (frequency[i] === 2) {
        counts2++;
    } else if (frequency[i] === 3) {
        counts3++;
    } else if (frequency[i] === 4) {
        counts4++;
    } else if (frequency[i] === 5) {
        counts5++;
    }
}
document.write("1 = " + counts1 + "<br>");
document.write("2 = " + counts2 + "<br>");
document.write("3 = " + counts3 + "<br>");
document.write("4 = " + counts4 + "<br>");
document.write("5 = " + counts5 + "<br>");
array = [10, 20, 30, 40, 50]
for (let i =  array.length - 1; i >=0; i--) {
    document.write( array[i] + "<br>")
    }
let word =  ["apple", "banana", "grape", "pineapple"]
let longest = word[0]
for (let i = 1; i < word.length; i++) {
   if (word[i].length > longest.length) {
        longest = word[i];
    }
    }
document.write("Longest word is: " + longest);
let numberss = [2, -3, 5, -7, 8, -1, 4];
let sum  = 0;
for (let i = 0; i < numberss.length; i++) {
    if (numberss[i] > 0) {
        sum = sum + numberss[i];
    }
}
document.write("Positive Sum = " + sum + "<br>");

let arr = [1, 2, 3, 2, 4, 2, 5];
for (let i = 0; i < arr.length; i++) {
   if (arr[i] === 2) {
      arr.splice(i, 1);  
      i--;  
   }
}
document.write("After removing 2: " + arr);
let greaternumber = [20, 60, 45, 75, 10, 90]
for (let i = 0; i < greaternumber.length; i++) {
    if (greaternumber[i]>50) {
        document.write(greaternumber[i] + "<br>");
    }
}
let array1 = [1, 2, 3, 4];
let array2 = [3, 4, 5, 6];
let merged = [];
for (let i = 0; i < array1.length; i++) {
    if (merged.indexOf(array1[i]) === -1) {
        merged.push(array1[i]);
    }
}
for (let j = 0; j < array2.length; j++) {
    if (merged.indexOf(array2[j]) === -1) {
        merged.push(array2[j]);
    }
}
let primenumber = [2, 3, 4, 5, 6, 7, 8, 9, 11];
for (let i = 0; i < primenumber.length; i++) {
    let num = primenumber[i];   
    let isPrime = true;
if (num < 2) {
        isPrime = false;
    } else {
        for (let j = 2; j < num; j++) {   
            if (num % j === 0) {
                isPrime = false;
                break;
            }
        }
    }
if (isPrime) {
        document.write(num + " is Prime<br>");
    } else {
        document.write(num + " is Not Prime<br>");
    }
}
 let array3 = [15, 9, 10, 20, 33, 45, 50];
    let divisible3 = 0;
    let divisible5 = 0;

    for (let i = 0; i < array3.length; i++) {
      if (array3[i] % 3 === 0) {
        divisible3++;
      }
      if (array3[i] % 5 === 0) {
        divisible5++;
      }
    }
    document.write("Divisible by 3 = " + divisible3 + "<br>");
    document.write("Divisible by 5 = " + divisible5 + "<br>");
    let smallestnumber = [45,12,78,3,56,1]
    let smallest = numbers[0];
for (let i = 0; i < smallestnumber.length; i++) {
    if (smallestnumber[i]< smallest) {
        smallestnumber[i] = smallest
    }
}
document.write("Smallest number = " + smallest);
let fruitscount = ["apple", "Mango", "grape","Banana", "Orange"]
let count = 0
for (let i = 0; i < fruitscount.length; i++) {
    let word = fruitscount[i].toLowerCase(); // case insensitive
    if (word.includes('a')) {
        count++;  // agar word me 'a' hai → count increase
    }
    document.write("Count of words containing 'a': " + count);
}