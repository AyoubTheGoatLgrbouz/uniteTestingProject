function capitalize(word){
    let uperWord = []
    for(let i = 0; i<word.length; i++){
        uperWord.push(word[i])
    }
    uperWord[0] = word[0].toUpperCase()
    return uperWord.join("") ;
}
function reverseString(word){
    let reversedArray = []
    for(let i = word.length -1; i>-1;i--){
        reversedArray.push(word[i])
    }
    return reversedArray.join("") ;
}

function caesarCipher(word, shiftFactor){
    let array = []
    let shiftedWord = []
    for(let i=0; i<word.length;i++ ){
            array.push(word[i].charCodeAt(0) +shiftFactor)
    }
    for(let i=0; i<array.length;i++){
        shiftedWord.push(String.fromCharCode(array[i]))
    }
    return shiftedWord.join("")
}


function analyseArray(array){
    let object = {
    average : 0,
    min: array[0],
    max :0,
    length : 0
    }
    object.length = array.length;
    for(let i= 0;i<array.length;i++){
        if(object.min > array[i]){
            object.min = array[i];
        }
    }
    for(let i= 0;i<array.length;i++){
        if(object.max < array[i]){
            object.max = array[i];
        }
    }
    object.average = array.reduce((total, current) => total + current, 0) / array.length;


    let Tostring = `object = {average: ${object.average},min: ${object.min},max: ${object.max},length: ${object.length}}`
    return Tostring;
}




export {capitalize, reverseString, caesarCipher,analyseArray}
