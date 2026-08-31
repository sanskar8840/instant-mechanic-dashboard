import Booking from '../models/Booking.js';
import Mechanic from '../models/Mechanic.js';

export async function getBookings(req, res, next) {
  try {
    const { page = 1, limit = 10, search = '', status = '', service = '', sort = 'bookingDate', order = 'desc' } = req.query;
    const query = {};
    if (status) query.status = status;
    if (service) query.category = service;

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { bookingId: regex },
        { 'vehicle.brand': regex },
        { 'vehicle.model': regex },
        { 'vehicle.number': regex },
        { service: regex },
        { category: regex }
      ];
    }

    const sortMap = { bookingDate: 'bookingDate', amount: 'amount', status: 'status', bookingId: 'bookingId' };
    const sortKey = sortMap[sort] || 'bookingDate';
    const sortDir = order === 'asc' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);

    let [items, total] = await Promise.all([
      Booking.find(query)
        .populate('customer', 'name email phone')
        .populate('mechanic', 'name status')
        .sort({ [sortKey]: sortDir })
        .skip(skip)
        .limit(Number(limit)),
      Booking.countDocuments(query)
    ]);

    // Search populated customer/mechanic names too. This fallback keeps the API intuitive.
    if (search && items.length === 0) {
      const all = await Booking.find({ status: status || { $exists: true } })
        .populate('customer', 'name email phone')
        .populate('mechanic', 'name status')
        .sort({ [sortKey]: sortDir });
      const needle = search.toLowerCase();
      const filtered = all.filter(b =>
        b.customer?.name?.toLowerCase().includes(needle) ||
        b.mechanic?.name?.toLowerCase().includes(needle)
      );
      total = filtered.length;
      items = filtered.slice(skip, skip + Number(limit));
    }

    res.json({ success: true, data: items, pagination: { page: Number(page), limit: Number(limit), total, pages: Math.max(1, Math.ceil(total / Number(limit))) } });
  } catch (err) { next(err); }
}

export async function getBookingById(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id).populate('customer').populate('mechanic');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (err) { next(err); }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const { status, mechanicId } = req.body;
    const allowed = ['Pending', 'Assigned', 'Mechanic On The Way', 'Completed', 'Cancelled'];
    if (!allowed.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });

    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    const oldStatus = booking.status;
    booking.status = status;
    if (mechanicId) booking.mechanic = mechanicId;
    await booking.save();

    if (booking.mechanic) {
      if (status === 'Completed' && oldStatus !== 'Completed') {
        await Mechanic.findByIdAndUpdate(booking.mechanic, { $inc: { jobsCompleted: 1 }, $set: { status: 'Available' } });
      } else if (['Assigned', 'Mechanic On The Way'].includes(status)) {
        await Mechanic.findByIdAndUpdate(booking.mechanic, { status: 'Busy' });
      } else if (status === 'Cancelled') {
        await Mechanic.findByIdAndUpdate(booking.mechanic, { status: 'Available' });
      }
    }

    const populated = await Booking.findById(booking._id).populate('customer', 'name email phone').populate('mechanic', 'name status');
    req.app.get('io')?.emit('booking:updated', populated);
    res.json({ success: true, data: populated });
  } catch (err) { next(err); }
}
