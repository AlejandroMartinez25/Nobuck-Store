import Order from '../models/Order.js'

/**
 * POST /api/orders
 * Create a new order
 */
export async function createOrder(req, res) {
  try {
    const {
      orderNumber,
      customer,
      shippingAddress,
      items,
      shippingMethod,
      shippingCost,
      subtotal,
      total,
      paymentMethod,
      cardLast4,
      status,
      notes,
    } = req.body

    // Validate required fields
    if (!customer?.firstName || !customer?.email) {
      return res.status(400).json({
        success: false,
        message: 'Informacion del cliente incompleta',
      })
    }

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'El pedido debe contener al menos un producto',
      })
    }

    const order = new Order({
      orderNumber,
      customer,
      shippingAddress,
      items,
      shippingMethod,
      shippingCost,
      subtotal,
      total,
      paymentMethod,
      cardLast4,
      status: status || 'confirmed',
      notes,
    })

    await order.save()

    res.status(201).json({
      success: true,
      message: 'Pedido creado exitosamente',
      data: order,
    })
  } catch (error) {
    console.error('Error creating order:', error)

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Ya existe un pedido con ese numero',
      })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Datos del pedido invalidos',
        errors: Object.values(error.errors).map((e) => e.message),
      })
    }

    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
    })
  }
}

/**
 * GET /api/orders
 * Get all orders (paginated)
 */
export async function getOrders(req, res) {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 20
    const skip = (page - 1) * limit
    const status = req.query.status
    const email = req.query.email

    const filter = {}
    if (status) filter.status = status
    if (email) filter['customer.email'] = email.toLowerCase()

    const [orders, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Order.countDocuments(filter),
    ])

    res.json({
      success: true,
      data: orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    res.status(500).json({
      success: false,
      message: 'Error al obtener los pedidos',
    })
  }
}

/**
 * GET /api/orders/:id
 * Get a single order by ID or orderNumber
 */
export async function getOrderById(req, res) {
  try {
    const { id } = req.params

    const order = await Order.findOne({
      $or: [
        { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null },
        { orderNumber: id.toUpperCase() },
      ],
    }).lean()

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Pedido no encontrado',
      })
    }

    res.json({ success: true, data: order })
  } catch (error) {
    console.error('Error fetching order:', error)
    res.status(500).json({
      success: false,
      message: 'Error al obtener el pedido',
    })
  }
}

/**
 * PATCH /api/orders/:id/status
 * Update order status
 */
export async function updateOrderStatus(req, res) {
  try {
    const { id } = req.params
    const { status } = req.body

    const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Estado invalido. Valores validos: ${validStatuses.join(', ')}`,
      })
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Pedido no encontrado',
      })
    }

    res.json({ success: true, data: order })
  } catch (error) {
    console.error('Error updating order status:', error)
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el pedido',
    })
  }
}

/**
 * GET /api/orders/stats
 * Get order statistics
 */
export async function getOrderStats(req, res) {
  try {
    const stats = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalRevenue: { $sum: '$total' },
        },
      },
    ])

    const totalOrders = await Order.countDocuments()
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$total' } } },
    ])

    res.json({
      success: true,
      data: {
        byStatus: stats,
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
      },
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    res.status(500).json({
      success: false,
      message: 'Error al obtener estadisticas',
    })
  }
}
