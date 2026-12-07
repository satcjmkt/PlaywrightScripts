let inpStr = "madam"
let lenStr = inpStr.length
let outStr = ""


let output = stringReverse(inpStr)
console.log(output)

function stringReverse(inpStr: string): string{    
for (let i=lenStr-1; i>=0; i--)
    {
	outStr += inpStr[i]   
    }	
	return outStr
}