const express = require('express')
const router = express.Router()

router.get('/window', (req, res) => {
  res.send('htmx window')
})

router.post('/login', (req, res) => {
    res.send('call auth logic and middleware')
})

router.post('/register', (req, res) => {
    res.send('call reg logic and middleware')
})