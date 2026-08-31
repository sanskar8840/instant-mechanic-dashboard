import Customer from '../models/Customer.js';
import Booking from '../models/Booking.js';

export async function getCustomers(req, res, next) {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 }).lean();
    const counts = await Booking.aggregate([{ $group: { _id: '$customer', bookings: { $sum: 1 }, spend: { $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, '$amount', 0] } } } }]);
    const map = new Map(counts.map(x => [String(x._id), x]));
    res.json({ success: true, data: customers.map(c => ({ ...c, bookings: map.get(String(c._id))?.bookings || 0, spend: map.get(String(c._id))?.spend || 0 })) });
  } catch (err) { next(err); }
}
