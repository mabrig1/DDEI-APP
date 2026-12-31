// Serves the built site and the course list from this repository, so the studio
// can be tried without touching the live site:
//
//   (cd backend && npm ci) && (cd frontend && npm ci && API_BASE_URL=http://127.0.0.1:4173 node build.js)
//   node course-studio/dev/local_site.js
//   SITE_URL=http://127.0.0.1:4173 ./start.sh make
//
// Routes that need the database answer with an error, which the pages already handle.
// ICONS_DIR may point at an unpacked @fortawesome/fontawesome-free package when the
// icon CDN is out of reach.
const path = require('path');
const fs = require('fs');

const root = path.join(__dirname, '..', '..');
const backend = path.join(root, 'backend');
const dist = path.join(root, 'frontend', 'dist');
const express = require(path.join(backend, 'node_modules', 'express'));
const { listCourses } = require(path.join(backend, 'src', 'controllers', 'courseController'));
const { SKILLS } = require(path.join(backend, 'src', 'data', 'skills'));

const ICONS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1';
const port = Number(process.env.PORT || 4173);
const app = express();

function page(file) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  return process.env.ICONS_DIR ? html.replaceAll(ICONS_URL, '/icons') : html;
}

app.get('/api/courses', listCourses);
app.get('/api/skills', (req, res) => res.json({ skills: SKILLS || [] }));
app.use('/api', (req, res) => res.status(503).json({ message: 'Not available in the local copy.' }));
if (process.env.ICONS_DIR) app.use('/icons', express.static(process.env.ICONS_DIR));
app.get(['/', '/course/:slug'], (req, res) => res.type('html').send(page('index.html')));
app.use(express.static(dist, { extensions: ['html'] }));
app.listen(port, '127.0.0.1', () => console.log(`Local copy of the site: http://127.0.0.1:${port}`));
