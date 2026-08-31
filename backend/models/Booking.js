import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  brand: String,
  model: String,
  number: String
}, { _id: false });

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true, index: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true, index: true },
  mechanic: { type: mongoose.Schema.Types.ObjectId, ref: 'Mechanic', default: null, index: true },
  vehicle: { type: vehicleSchema, required: true },
  service: { type: String, required: true, index: true },
  category: { type: String, required: true, index: true },
  status: {
    type: String,
    enum: ['Pending', 'Assigned', 'Mechanic On The Way', 'Completed', 'Cancelled'],
    default: 'Pending',
    index: true
  },
  amount: { type: Number, required: true, min: 0 },
  bookingDate: { type: Date, required: true, index: true },
  notes: { type: String, default: '' }
}, { timestamps: true });

bookingSchema.index({ bookingDate: -1, status: 1 });

export default mongoose.model('Booking', bookingSchema);
