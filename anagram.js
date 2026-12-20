// check anagram





function isAnagram(str1, str2) {

    reversedstr1 = str1.split("").sort().join("");
    reversedstr2 = str2.split("").sort().join("");

    return reversedstr1 === reversedstr2;


}
    // Remove whitespace and convert to lowercase

    console.log(isAnagram("listen", "silent")); // true