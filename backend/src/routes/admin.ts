import express from 'express';
import prisma from '../lib/prisma';
import { authenticateAdmin } from '../middleware/auth';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

// All admin routes require authentication
router.use(authenticateAdmin);

// GET /api/admin/bookings - Get all bookings with filters
router.get('/bookings', async (req: AuthRequest, res) => {
  try {
    const {
      page = '1',
      limit = '50',
      search = '',
      ticketType = '',
      startDate = '',
      endDate = '',
    } = req.query;

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    // Build where clause
    const where: any = {};

    // Search filter (name, email, or booking id)
    // Note: SQLite doesn't support case-insensitive mode, so we use contains
    if (search) {
      where.OR = [
        { name: { contains: search as string } },
        { email: { contains: search as string } },
        { id: { contains: search as string } },
      ];
    }

    // Ticket type filter
    if (ticketType) {
      where.ticketTypeId = ticketType;
    }

    // Date range filter
    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate as string);
      }
      if (endDate) {
        const end = new Date(endDate as string);
        end.setHours(23, 59, 59, 999);
        where.date.lte = end;
      }
    }

    // Get bookings with pagination
    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          ticketType: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limitNum,
      }),
      prisma.booking.count({ where }),
    ]);

    // Convert prices to rupees
    const bookingsWithRupees = bookings.map(booking => ({
      ...booking,
      ticketType: {
        ...booking.ticketType,
        price: booking.ticketType.price / 100,
      },
    }));

    res.json({
      bookings: bookingsWithRupees,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Error fetching admin bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

export default router;

