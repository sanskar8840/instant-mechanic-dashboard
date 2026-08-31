import mongoose from 'mongoose';

const mechanicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  speciality: { type: String, required: true },
  status: { type: String, enum: ['Available', 'Busy', 'Offline'], default: 'Available' },
  jobsCompleted: { type: Number, default: 0 },
  rating: { type: Number, min: 0, max: 5, default: 4.5 },
  city: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Mechanic', mechanicSchema);
