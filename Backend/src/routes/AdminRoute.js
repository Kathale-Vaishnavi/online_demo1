import express from 'express';
import { getAdminDashboardStats } from '../controller/AdminController.js';

const AdminRoute = express.Router();

// ✅ Admin dashboard stats route (GET request)
AdminRoute.get('/stats', getAdminDashboardStats);

export default AdminRoute;                