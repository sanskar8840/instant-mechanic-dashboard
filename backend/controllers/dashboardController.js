import Booking from '../models/Booking.js';
import Customer from '../models/Customer.js';
import Mechanic from '../models/Mechanic.js';

function dayStart(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function getDashboard(req, res, next) {
  try {
    const today = dayStart();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);

    const [
      totalBookings, todayBookings, completedBookings, pendingBookings, cancelledBookings,
      activeMechanics, newCustomers, revenueAgg, statusBreakdown, serviceBreakdown, trend, recentBookings
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ bookingDate: { $gte: today } }),
      Booking.countDocuments({ status: 'Completed' }),
      Booking.countDocuments({ status: { $in: ['Pending', 'Assigned', 'Mechanic On The Way'] } }),
      Booking.countDocuments({ status: 'Cancelled' }),
      Mechanic.countDocuments({ status: { $in: ['Available', 'Busy'] } }),
      Customer.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Booking.aggregate([
        { $match: { status: 'Completed' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      Booking.aggregate([{ $group: { _id: '$status', value: { $sum: 1 } } }, { $sort: { value: -1 } }]),
      Booking.aggregate([{ $group: { _id: '$category', value: { $sum: 1 } } }, { $sort: { value: -1 } }]),
      Booking.aggregate([
        { $match: { bookingDate: { $gte: sevenDaysAgo } } },
        { $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$bookingDate' } },
          bookings: { $sum: 1 },
          revenue: { $sum: { $cond: [{ $eq: ['$status', 'Completed'] }, '$amount', 0] } }
        } },
        { $sort: { _id: 1 } }
      ]),
      Booking.find().sort({ bookingDate: -1 }).limit(8).populate('customer', 'name').populate('mechanic', 'name')
    ]);

    const trendMap = new Map(trend.map(x => [x._id, x]));
    const series = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sevenDaysAgo);
      d.setDate(sevenDaysAgo.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const row = trendMap.get(key);
      series.push({ date: key, bookings: row?.bookings || 0, revenue: row?.revenue || 0 });
    }

    res.json({
      success: true,
      data: {
        metrics: {
          totalBookings, todayBookings, completedBookings, pendingBookings, cancelledBookings,
          totalRevenue: revenueAgg[0]?.total || 0, activeMechanics, newCustomers
        },
        bookingTrend: series,
        statusBreakdown: statusBreakdown.map(x => ({ name: x._id, value: x.value })),
        serviceBreakdown: serviceBreakdown.map(x => ({ name: x._id, value: x.value })),
        recentBookings
      }
    });
  } catch (err) { next(err); }
}
