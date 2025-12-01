import express from 'express';
import prisma from '../lib/prisma';

const router = express.Router();

// GET /api/tickets - Get all active ticket types
router.get('/', async (req, res) => {
  try {
    const tickets = await prisma.ticketType.findMany({
      where: { active: true },
      orderBy: { price: 'asc' },
    });

    // Convert price from paise to rupees for frontend
    const ticketsWithRupees = tickets.map(ticket => ({
      ...ticket,
      price: ticket.price / 100, // Convert paise to rupees
    }));

    res.json(ticketsWithRupees);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
});

export default router;





