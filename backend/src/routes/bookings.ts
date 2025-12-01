import express from 'express';
import prisma from '../lib/prisma';
import { z } from 'zod';

const router = express.Router();

// Validation schema
const createBookingSchema = z.object({
  ticketTypeId: z.string().uuid(),
  quantity: z.number().int().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeslot: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(10),
  addons: z.any().optional(),
});

// POST /api/bookings - Create a new booking
router.post('/', async (req, res) => {
  try {
    const data = createBookingSchema.parse(req.body);

    // Get ticket type to check maxPerSlot
    const ticketType = await prisma.ticketType.findUnique({
      where: { id: data.ticketTypeId },
    });

    if (!ticketType || !ticketType.active) {
      return res.status(404).json({ error: 'Ticket type not found or inactive' });
    }

    // Check capacity using transaction
    const bookingDate = new Date(data.date);
    bookingDate.setHours(0, 0, 0, 0);

    const result = await prisma.$transaction(async (tx) => {
      // Count existing bookings for this ticket type, date, and timeslot
      const existingBookings = await tx.booking.findMany({
        where: {
          ticketTypeId: data.ticketTypeId,
          date: bookingDate,
          timeslot: data.timeslot,
          paymentStatus: {
            in: ['PENDING', 'SUCCESS'],
          },
        },
      });

      const totalBooked = existingBookings.reduce((sum, b) => sum + b.quantity, 0);
      const availableSlots = ticketType.maxPerSlot - totalBooked;

      if (data.quantity > availableSlots) {
        throw new Error(
          `Only ${availableSlots} ticket(s) available for this timeslot. Requested: ${data.quantity}`
        );
      }

      // Create booking with PENDING status
      const booking = await tx.booking.create({
        data: {
          ticketTypeId: data.ticketTypeId,
          quantity: data.quantity,
          date: bookingDate,
          timeslot: data.timeslot,
          name: data.name,
          email: data.email,
          phone: data.phone,
          addons: data.addons ? JSON.stringify(data.addons) : null,
          paymentStatus: 'PENDING',
        },
        include: {
          ticketType: true,
        },
      });

      return booking;
    });

    // Convert price to rupees
    const bookingResponse = {
      ...result,
      ticketType: {
        ...result.ticketType,
        price: result.ticketType.price / 100,
      },
    };

    res.status(201).json(bookingResponse);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid booking data', details: error.errors });
    }
    console.error('Error creating booking:', error);
    res.status(400).json({ error: error.message || 'Failed to create booking' });
  }
});

// GET /api/bookings/:id - Get booking details
router.get('/:id', async (req, res) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
      include: {
        ticketType: true,
      },
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Convert price to rupees
    const bookingResponse = {
      ...booking,
      ticketType: {
        ...booking.ticketType,
        price: booking.ticketType.price / 100,
      },
    };

    res.json(bookingResponse);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

export default router;





