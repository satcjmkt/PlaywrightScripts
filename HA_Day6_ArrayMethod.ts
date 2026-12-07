let eArraypush = [1, 2, 3, 4, 5, 'Text',undefined];
let eArraypop = [10, 5, 'Name'];
let eArrayshift = [1, 2, 3, 4, 5];
let eArrayunshift = [15, 12, 31, 54, 95];
let eArrayjoin = [62, 25, 43, 94, 5];
let eArrayreverse = [5, 12, 33, 94, 35, 'Check'];
let eArraysort = [99, 22, 3, 54, 65, 'Ak', 'My'];

console.log ("The Push output is: " + arrayPush(eArraypush));
console.log ("The Pop output is: " + arrayPop(eArraypop));
console.log ("The Shift output is: " + arrayShift(eArrayshift));
console.log ("The Unshift output is: " + arrayUnshift(eArrayunshift));
console.log ("The Include output is: " + arrayInclude(eArraypush));
console.log ("The IndexOf output is: " + arrayIndexOf(eArraypop));
console.log ("The Join output is: " + arrayJoin(eArrayjoin));
console.log ("The Reverse output is: " + arrayReverse(eArrayreverse));
console.log ("The Sort output is: " + arraySort(eArraysort));

function arrayPush(eArraypush: any[])
{
    //Pushing a new element to the end of the array
    eArraypush.push(6);
    //console.log("After pushing 6 to the end of the array: " + eArraypush.join(", "));
    return eArraypush;
}
function arrayPop(eArraypop: any[])
{
    //Popping the last element from the array
    eArraypop.pop();
    //console.log("After popping the last element from the array: " + eArraypop.join(", "));
    return eArraypop;
}
function arrayShift(eArrayshift: any[])
{
    //Shifting the first element from the array
    eArrayshift.shift();
    //console.log("After shifting the first element from the array: " + eArrayshift.join(", "));
    return eArrayshift
}
function arrayUnshift(eArrayunshift: number[])
{
    //Add the to the array at the beginning of the array
    eArrayunshift.unshift(60);
    //console.log("After unshifting 10 to the beginning of the array: " + eArrayunshift.join(", "));
    return eArrayunshift
}
function arrayInclude(eArraypush: any[])
{
    return eArraypush.includes(3);
}
function arrayIndexOf(eArraypush: any[])
{
    return eArraypop.indexOf(5);
}
function arrayJoin(eArrayjoin: any[])
{
    return eArrayjoin.join("- ");
}
function arrayReverse(eArrayreverse: any[])
{
    return eArrayreverse.reverse()
}
function arraySort(eArraysort: any[])
{
    return eArraysort.sort();
}