const { SKILLS } = require('../data/skills');

function listSkills(req, res) {
  res.json({ skills: SKILLS });
}

module.exports = { listSkills };
