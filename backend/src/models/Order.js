import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  variantId: { type: Number, required: true },
  title: { type: String, required: true },
  variantTitle: { type: String, default: '' },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: { type: String, default: '' },
})

const customerSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
})

const shippingAddressSchema = new mongoose.Schema({
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true, default: 'Colombia' },
  postalCode: { type: String, default: '' },
})

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    customer: {
      type: customerSchema,
      required: true,
    },

    shippingAddress: {
      type: shippingAddressSchema,
      required: true,
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: [
        (v) => v.length > 0,
        'El pedido debe tener al menos un item',
      ],
    },

    shippingMethod: {
      type: String,
      enum: ['standard', 'express'],
      default: 'standard',
    },

    shippingCost: {
      type: Number,
      default: 0,
    },

    subtotal: {
      type: Number,
      required: true,
    },

    total: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: ['credit_card', 'debit_card', 'pse'],
      default: 'credit_card',
    },

    cardLast4: {
      type: String,
      maxlength: 4,
    },

    status: {
      type: String,
      enum: [
        'pending',
        'confirmed',
        'processing',
        'shipped',
        'delivered',
        'cancelled',
      ],
      default: 'confirmed',
    },

    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

// Virtual: full customer name
orderSchema.virtual('customer.fullName').get(function () {
  return `${this.customer.firstName} ${this.customer.lastName}`
})

// Indexes
orderSchema.index({ 'customer.email': 1 })
orderSchema.index({ createdAt: -1 })
orderSchema.index({ status: 1 })

export default mongoose.model('Order', orderSchema)