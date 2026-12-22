const mongoose = require('mongoose');

const versionSchema = new mongoose.Schema({
  fileUrl: { type: String, required: true },
  notes: { type: String },
  uploadedAt: { type: Date, default: Date.now }
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { 
    type: String, 
    enum: ['Pending', 'In-Progress', 'Approved'], 
    default: 'Pending' 
  },
  versions: [versionSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', projectSchema);
