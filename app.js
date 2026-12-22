require('dotenv').config();
const express = require('express');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const uploadDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const upload = multer({ dest: 'public/uploads/' });

// --- PERSISTENT MOCK DATABASE ---
const dbFile = path.join(__dirname, 'data.json');
let mockDb = [];
let nextId = 1;

if (fs.existsSync(dbFile)) {
  try {
    const data = JSON.parse(fs.readFileSync(dbFile, 'utf8'));
    mockDb = data.mockDb || [];
    nextId = data.nextId || 1;
    mockDb.forEach(p => {
      if(p.createdAt) p.createdAt = new Date(p.createdAt);
      if(p.versions) {
        p.versions.forEach(v => {
          if(v.uploadedAt) v.uploadedAt = new Date(v.uploadedAt);
        });
      }
    });
  } catch (e) {
    console.error('Failed to parse data.json', e);
  }
}

const saveDb = () => {
  fs.writeFileSync(dbFile, JSON.stringify({ mockDb, nextId }, null, 2));
};

// Routes
app.get('/', (req, res) => res.redirect('/dashboard'));

app.get('/project', (req, res) => res.redirect('/dashboard')); // Fallback 

app.get('/dashboard', (req, res) => {
  try {
    const projects = [...mockDb].sort((a, b) => b.createdAt - a.createdAt);
    res.render('dashboard', { projects });
  } catch (error) {
    res.render('dashboard', { projects: [] }); 
  }
});

app.get('/new-request', (req, res) => res.render('new-request'));

app.post('/new-request', (req, res) => {
  try {
    const { title, description } = req.body;
    const newProject = {
      _id: String(nextId++),
      title,
      description,
      status: 'Pending',
      versions: [],
      createdAt: new Date()
    };
    mockDb.push(newProject);
    saveDb();
    res.redirect('/dashboard');
  } catch (error) {
    console.error('Error in new-request:', error);
    res.status(500).send('Error creating request');
  }
});

app.get('/project/:id', (req, res) => {
  const project = mockDb.find(p => p._id === req.params.id);
  if (!project) {
    return res.status(404).send('Project not found - are you checking a design that was created before the server restarted?');
  }
  res.render('details', { project });
});

app.post('/project/:id/upload', upload.single('designFile'), (req, res) => {
  try {
    const project = mockDb.find(p => p._id === req.params.id);
    if (!project) return res.status(404).send('Project not found');

    const fileUrl = req.file ? `/uploads/${req.file.filename}` : '/placeholder-image.jpg';
    const notes = req.body.notes || '';

    project.versions.push({
      fileUrl,
      notes,
      uploadedAt: new Date()
    });
    
    if (project.status === 'Pending') {
      project.status = 'In-Progress';
    }
    
    saveDb();
    res.redirect(`/project/${project._id}`);
  } catch (error) {
    console.error('Error uploading:', error);
    res.status(500).send('Error uploading version');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Running with Persistent Mock Database (data.json)');
});
