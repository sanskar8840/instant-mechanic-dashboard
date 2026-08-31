import Mechanic from '../models/Mechanic.js';
import Booking from '../models/Booking.js';

export async function getMechanics(req, res, next) {
  try {
    const mechanics = await Mechanic.find().sort({ status: 1, jobsCompleted: -1 }).lean();
    const ids = mechanics.map(m => m._id);
    const latest = await Booking.aggregate([
      { $match: { mechanic: { $in: ids } } },
      { $sort: { bookingDate: -1 } },
      { $group: { _id: '$mechanic', bookingId: { $first: '$bookingId' }, status: { $first: '$status' }, service: { $first: '$service' } } }
    ]);
    const map = new Map(latest.map(x => [String(x._id), x]));
    res.json({ success: true, data: mechanics.map(m => ({ ...m, currentOrLastBooking: map.get(String(m._id)) || null })) });
  } catch (err) { next(err); }
}
