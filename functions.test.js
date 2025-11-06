import { capitalize, reverseString,caesarCipher,analyseArray } from "./functions";


test.skip('word should be capitalized', () => {
    let word = 'ayoub';
    expect(capitalize(word)).toEqual('Ayoub')
})

test.skip('word should be reversed', () => {
    let word = 'ayoub';
    expect(reverseString(word)).toEqual('buoya')
})

test.skip('word should be shifted', () => {
    let word = 'Hello';
    let shiftFactor = 3
    expect(caesarCipher(word, shiftFactor)).toEqual('Khoor')
})

test('Array should have to correct properties ', () => {
    let array = [2,3,6,9,5]
    expect(analyseArray(array)).toEqual("object = {average: 5,min: 2,max: 9,length: 5}")
})