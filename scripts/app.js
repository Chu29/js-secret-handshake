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
