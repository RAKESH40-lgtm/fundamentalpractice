/* Asked as: "Reverse hello to get olleh. First with built-ins, then without them." Easy.
Example
reverseString("hello")            → "olleh"
reverseString("hello from india") → "aidni morf olleh" */

// with built-ins by .split(" ").reverse("").join("")

function builtIn(str){
    return str.split("").reverse("").join("")
}
console.log("With builtin")
console.log(builtIn("hello"))
console.log(builtIn("hello from india"))
console.log("----------------")
// with out builtin i will use the for loop and have the empty string which has the value from this loop but loop iterate from length-1

function withOutBuilt(str){
    let reverseStr =""
    for(let i= str.length -1 ;i > 0 ;i--){
        reverseStr+=str[i]
    }
    return reverseStr
}
console.log("With out  builtin")
console.log(withOutBuilt("hello"))
console.log(withOutBuilt("hello from india"))
console.log("----------------")