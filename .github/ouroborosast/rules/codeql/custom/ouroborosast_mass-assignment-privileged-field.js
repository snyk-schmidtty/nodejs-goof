var express = require('express');
var typeorm = require('typeorm');
var router = express.Router();

router.post('/a', async (req, res) => {
  const repo = typeorm.getConnection('mysql').getRepository('Users');
  const user = {};
  user.name = req.body.name;
  // ruleid: ouroborosast/mass-assignment-privileged-field
  user.role = req.body.role;
  await repo.save(user);
  res.sendStatus(200);
});

router.post('/b', async (req, res) => {
  const repo = typeorm.getConnection('mysql').getRepository('Users');
  const data = {
    name: req.body.name,
    // ruleid: ouroborosast/mass-assignment-privileged-field
    isAdmin: req.body.isAdmin,
  };
  await repo.save(data);
  res.sendStatus(200);
});

router.post('/c', async (req, res) => {
  const repo = typeorm.getConnection('mysql').getRepository('Users');
  const user = {};
  user.name = req.body.name;
  // ok: ouroborosast/mass-assignment-privileged-field
  user.role = 'user';
  await repo.save(user);
  res.sendStatus(200);
});

router.post('/d', async (req, res) => {
  const repo = typeorm.getConnection('mysql').getRepository('Users');
  const user = {};
  user.name = req.body.name;
  user.address = req.body.address;
  // ok: ouroborosast/mass-assignment-privileged-field
  await repo.save(user);
  res.sendStatus(200);
});

router.post('/e', async (req, res) => {
  const preview = {};
  // ok: ouroborosast/mass-assignment-privileged-field
  preview.role = req.body.role;
  res.json(preview);
});

module.exports = router;
