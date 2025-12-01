import express from 'express';
import prisma from '../lib/prisma';
import { z } from 'zod';

const router = express.Router();

// Validation schema
const simulatePaymentSchema = z.object({
  bookingId: z.string().uuid(),
  status: z.enum(['SUCCESS', 'FAILED']),
});

// POST /api/payments/simulate - Simulate payment processing
router.post('/simulate', async (req, res) => {
  try {
    const data = simulatePaymentSchema.parse(req.body);

    // Find booking
    const booking = await prisma.booking.findUnique({
      where: { id: data.bookingId },
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.paymentStatus !== 'PENDING') {
      return res.status(400).json({ error: 'Booking payment already processed' });
    }

    // Generate fake payment reference
    const paymentRef = `PAY${Date.now()}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    // Update booking
    const updatedBooking = await prisma.booking.update({
      where: { id: data.bookingId },
      data: {
        paymentStatus: data.status,
        paymentRef: data.status === 'SUCCESS' ? paymentRef : null,
      },
      include: {
        ticketType: true,
      },
    });

    // Convert price to rupees
    const bookingResponse = {
      ...updatedBooking,
      ticketType: {
        ...updatedBooking.ticketType,
        price: updatedBooking.ticketType.price / 100,
      },
    };

    res.json({
      success: true,
      booking: bookingResponse,
      message: `Payment ${data.status.toLowerCase()}`,
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid payment data', details: error.errors });
    }
    console.error('Error simulating payment:', error);
    res.status(500).json({ error: 'Failed to process payment' });
  }
});

export default router;





