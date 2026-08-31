import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';
import Mechanics from './pages/Mechanics';
import Customers from './pages/Customers';
export default function App(){return <Layout><Routes><Route path="/" element={<Dashboard/>}/><Route path="/bookings" element={<Bookings/>}/><Route path="/mechanics" element={<Mechanics/>}/><Route path="/customers" element={<Customers/>}/></Routes></Layout>}
