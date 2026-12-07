
export
let inpStr = "madam "
inpStr = inpStr.trim()
let wordinp: string[] = inpStr.split("")
let lenStr = wordinp.length
console.log("Input String: " + wordinp)
let outStr = ""

let output  = reverseStringonly(wordinp)
console.log("Output String: " + output)
let check = checkPalindrome(inpStr)

function reverseStringonly(text: string[]){
for (let i=lenStr-1; i>=0; i--)
    {
    outStr += wordinp[i]   
    }
return outStr
}

function checkPalindrome(textchk: string) {
    if (textchk === outStr) {
        return (console.log("The given string is a palindrome."))
    }
    else {
    return (console.log("The given string is not a palindrome."))
    }
}