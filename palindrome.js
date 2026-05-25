/**
 * @param {number} x
 * @return {boolean}
 */
 // Pegar um numero, inverter e verificar se é palíndromo ou não.
var isPalindrome = function(x) {
    let num = x
    let stg = String(num)
    let inv = stg.split('').reverse().join('')

    if(stg === inv){
        return true

    }else{
        return false
    }
};