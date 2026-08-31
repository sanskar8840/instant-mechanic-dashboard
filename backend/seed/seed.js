import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Customer from '../models/Customer.js';
import Mechanic from '../models/Mechanic.js';
import Booking from '../models/Booking.js';

const firstNames = ['Aarav','Vivaan','Aditya','Arjun','Rohan','Rahul','Aman','Kunal','Neha','Priya','Ananya','Isha','Ritika','Kavya','Sneha','Nikhil','Mohit','Sahil','Pooja','Simran'];
const lastNames = ['Sharma','Verma','Yadav','Gupta','Singh','Khan','Mehta','Jain','Patel','Mishra'];
const cities = ['Noida','Greater Noida','Delhi','Ghaziabad','Gurugram','Faridabad'];
const services = [
  { name: 'Flat Tyre Repair', category: 'Tyre', min: 450, max: 950 },
  { name: 'Battery Jump Start', category: 'Battery', min: 600, max: 1300 },
  { name: 'Battery Replacement', category: 'Battery', min: 2200, max: 6500 },
  { name: 'Emergency Towing', category: 'Towing', min: 1200, max: 4500 },
  { name: 'Engine Diagnosis', category: 'Engine', min: 800, max: 2500 },
  { name: 'Minor Repair', category: 'Repair', min: 700, max: 2200 },
  { name: 'Oil & Fluids', category: 'Maintenance', min: 900, max: 2400 },
  { name: 'Brake Assistance', category: 'Brakes', min: 1000, max: 3200 }
];
const vehicles = [
  ['Maruti','Swift'],['Hyundai','Creta'],['Tata','Nexon'],['Mahindra','XUV300'],['Honda','City'],['Kia','Seltos'],['Toyota','Glanza'],['Maruti','Baleno'],['Hyundai','i20'],['Tata','Punch']
];
const statuses = ['Pending','Assigned','Mechanic On The Way','Completed','Completed','Completed','Completed','Cancelled'];
const specialties = ['General Repair','Battery','Tyre','Engine','Towing','Brakes'];
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
const rand = (min,max) => Math.floor(Math.random()*(max-min+1))+min;

await connectDB();
await Promise.all([Booking.deleteMany({}), Customer.deleteMany({}), Mechanic.deleteMany({})]);

const customers = await Customer.insertMany(Array.from({ length: 80 }, (_, i) => {
  const name = `${pick(firstNames)} ${pick(lastNames)}`;
  return { name, email: `customer${i+1}@example.com`, phone: `9${String(100000000 + i).slice(-9)}`, city: pick(cities), createdAt: new Date(Date.now()-rand(0,60)*86400000) };
}));

const mechanics = await Mechanic.insertMany(Array.from({ length: 24 }, (_, i) => ({
  name: `${pick(firstNames)} ${pick(lastNames)}`, phone: `8${String(200000000 + i).slice(-9)}`, speciality: pick(specialties),
  status: pick(['Available','Available','Busy','Offline']), jobsCompleted: rand(12, 165), rating: Number((4 + Math.random()).toFixed(1)), city: pick(cities)
})));

const bookings = [];
for (let i=1;i<=560;i++) {
  const svc=pick(services); const v=pick(vehicles); const status=pick(statuses);
  const daysAgo=rand(0,75); const date=new Date(Date.now()-daysAgo*86400000-rand(0,23)*3600000-rand(0,59)*60000);
  const mechanic = status === 'Pending' ? null : pick(mechanics)._id;
  bookings.push({
    bookingId:`IM${String(i).padStart(5,'0')}`, customer:pick(customers)._id, mechanic, vehicle:{brand:v[0],model:v[1],number:`UP16${String.fromCharCode(65+rand(0,25))}${String.fromCharCode(65+rand(0,25))}${rand(1000,9999)}`},
    service:svc.name, category:svc.category, status, amount:rand(svc.min,svc.max), bookingDate:date, notes: status==='Cancelled'?'Customer cancelled request':''
  });
}
await Booking.insertMany(bookings);
console.log(`Seeded ${customers.length} customers, ${mechanics.length} mechanics, ${bookings.length} bookings`);
await mongoose.disconnect();
