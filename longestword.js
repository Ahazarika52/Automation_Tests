function Longestword(str){

    const words = str.split(' ');
    let longestWord = '';

    for (const word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }

    return longestWord; 
}
console.log(Longestword("The quick brown fox jumped over the lazy dog"));