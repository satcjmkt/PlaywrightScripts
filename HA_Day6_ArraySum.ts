let numArray: number[] = [20,15,96,66,45,333];
let total: number = 0;

function sumArray(numArray: number[])
{    
    for (let i = 0; i<numArray.length; i++)
    {
        total += numArray[i];
    }
    return total;
}

console.log(`The Sum of the Array is ${sumArray(numArray)}`)
