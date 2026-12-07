
export
let inpStr = "listen, Silent"
inpStr = inpStr.toLowerCase()
let words: string[] = inpStr.split(",")
const firstWord: string = words[0].trim()
const secondWord: string = words[1].trim()
let word1new1: string = ""
let word2new1: string = ""

console.log("Input String: " + firstWord + " " + secondWord)

stringAnagram (firstWord, secondWord);


function stringAnagram(word1: string, word2: string)
{
    word1new1 = word1.split("").sort().join("");
    word2new1 = word2.split("").sort().join("");
    
    if (word1.length !== word2.length) {
        console.log("The two strings does not match.");
    }
    if (word1new1 === word2new1) {
        console.log("The two strings are anagrams.");
    }
    else {
    console.log("The two strings are not anagrams.")
    }
}