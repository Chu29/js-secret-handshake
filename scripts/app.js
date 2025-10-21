'use strict'

// select dom elements
const input = document.querySelector('.input')
const output = document.querySelector('.output')
const shakeHandsBtn = document.querySelector('.btn')

// store secret msgs
const secretMessages = [
  { number: 1, message: 'wink' },
  { number: 10, message: 'double blink' },
  { number: 100, message: 'close your eyes' },
  { number: 1000, message: 'jump' }
]

const toBinary = (number) => {
  let binary = ''
  while (number > 0) {
    binary += number % 2
    number = parseInt(number / 2)
  }
  return binary
}

// display message
const displayMsg = () => {
  const binaryNum = toBinary(Number(input.value)) // convert input to binary
  const arrBin = binaryNum.split('') // split the binaryNum and store into an array arrBin
  console.log(arrBin)
  const reverseArrBIn = arrBin.reverse()
  const message = []

  for (let index = 0; index < reverseArrBIn.length; index++) {
    if (index < secretMessages.length && binaryNum[index] === '1') {
      message.push(secretMessages[index].message)
    }
  }

  // if the number contains '10000'
  if (binaryNum.length >= 5 && binaryNum[binaryNum.length - 5] === '1') {
    message.reverse()
  }

  output.innerHTML = `[${message.join(',')}]`
}

shakeHandsBtn.addEventListener('click', displayMsg)
