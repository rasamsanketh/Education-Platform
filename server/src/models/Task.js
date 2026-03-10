const mongoose = require('mongoose');
const { Schema } = mongoose;

const taskSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // creator's id (student or teacher)
  title: { type: String, required: true },
  description: { type: String },
  dueDate: { type: Date },
  progress: { type: String, enum: ['not-started','in-progress','completed'], default: 'not-started' },
}, { timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } });

module.exports = mongoose.model('Task', taskSchema);
