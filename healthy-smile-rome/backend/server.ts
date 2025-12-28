/**
 * BACKEND SERVER CODE
 * Use this code to run the Node.js/Express server.
 * Requires: npm install express cors prisma @prisma/client body-parser dotenv
 */

import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes

// Get All Services
app.get('/api/services', async (req, res) => {
  const services = await prisma.service.findMany();
  res.json(services);
});

// Create Appointment
app.post('/api/appointments', async (req, res) => {
  const { date, patientName, patientEmail, patientPhone, serviceId, notes } = req.body;
  try {
    const appointment = await prisma.appointment.create({
      data: {
        date: new Date(date),
        patientName,
        patientEmail,
        patientPhone,
        serviceId,
        notes,
        status: 'PENDING'
      }
    });
    // TODO: Send Email Notification via Nodemailer/SendGrid here
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: 'Booking failed' });
  }
});

// Admin: Get Appointments
app.get('/api/admin/appointments', async (req, res) => {
  // TODO: Add JWT Middleware check here
  const appointments = await prisma.appointment.findMany({
    orderBy: { date: 'asc' },
    include: { service: true }
  });
  res.json(appointments);
});

// Admin: Update Status
app.patch('/api/admin/appointments/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const updated = await prisma.appointment.update({
    where: { id },
    data: { status }
  });
  res.json(updated);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});