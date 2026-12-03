var express = require('express')
var router = express.Router()

router.post('/', async (req, res, next) => {
  const repo = getRepo("Users")
  const user = {}
  user.name = req.body.name
  user.address = req.body.address
  user.role = req.body.role
  // ruleid: ouroborosast.mass-assignment-privileged-field-from-request-body
  const savedRecord = await repo.save(user)
  return res.sendStatus(200)
})

router.post('/v2', async (req, res, next) => {
  const repo = getRepo("Users")
  // ruleid: ouroborosast.mass-assignment-privileged-field-from-request-body
  await repo.save({ name: req.body.name, isAdmin: req.body.isAdmin })
  return res.sendStatus(200)
})

router.post('/safe1', async (req, res, next) => {
  const repo = getRepo("Users")
  const user = {}
  user.name = req.body.name
  user.address = req.body.address
  user.role = 'user'
  // ok: ouroborosast.mass-assignment-privileged-field-from-request-body
  await repo.save(user)
  return res.sendStatus(200)
})

router.post('/safe2', async (req, res, next) => {
  const repo = getRepo("Users")
  // ok: ouroborosast.mass-assignment-privileged-field-from-request-body
  await repo.save({ name: req.body.name, role: 'user' })
  return res.sendStatus(200)
})
