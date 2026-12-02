const express = require('express')
const router = express.Router()

router.post('/', async (req, res) => {
  const repo = conn.getRepository('Users')
  const user = {}
  user.name = req.body.name
  // ruleid: ouroborosast.mass-assignment-privileged-field-from-request-body
  user.role = req.body.role
  const saved = await repo.save(user)
  res.json(saved)
})

router.post('/b', async (req, res) => {
  const account = {}
  account.email = req.body.email
  // ruleid: ouroborosast.mass-assignment-privileged-field-from-request-body
  account.isAdmin = req.body.isAdmin
  await Users.create(account)
  res.sendStatus(200)
})

router.post('/c', async (req, res) => {
  const repo = conn.getRepository('Users')
  const user = {}
  user.name = req.body.name
  // ok: ouroborosast.mass-assignment-privileged-field-from-request-body
  user.role = 'user'
  await repo.save(user)
  res.sendStatus(200)
})

router.post('/d', async (req, res) => {
  const repo = conn.getRepository('Users')
  const user = {}
  // ok: ouroborosast.mass-assignment-privileged-field-from-request-body
  user.name = req.body.name
  // ok: ouroborosast.mass-assignment-privileged-field-from-request-body
  user.address = req.body.address
  await repo.save(user)
  res.sendStatus(200)
})

router.post('/e', async (req, res) => {
  const view = {}
  // ok: ouroborosast.mass-assignment-privileged-field-from-request-body
  view.role = req.body.role
  res.json(view)
})
