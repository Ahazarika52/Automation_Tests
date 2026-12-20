


function isPalindrome(str) {
    const reversedstring = str.split('').reverse().join('');
    return str === reversedstring;
}

console.log(isPalindrome("racecar"));


    