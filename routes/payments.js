const express = require('express');
const Razorpay = require('razorpay');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/Payment');
const Course = require('../models/Course');
const User = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay order
router.post('/create-razorpay-order', auth, async (req, res) => {
  try {
    const { courseId } = req.body;
    
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const options = {
      amount: course.price * 100, // Convert to paise
      currency: 'INR',
      receipt: `order_${courseId}_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create Stripe payment intent
router.post('/create-stripe-intent', auth, async (req, res) => {
  try {
    const { courseId } = req.body;
    
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: course.price * 100, // Convert to cents
      currency: 'usd',
      metadata: { courseId, userId: req.user.userId }
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify Razorpay payment
router.post('/verify-razorpay', auth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, courseId } = req.body;

    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: 'Invalid signature' });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Create payment record
    const payment = new Payment({
      user: req.user.userId,
      course: courseId,
      amount: course.price,
      paymentMethod: 'razorpay',
      paymentId: razorpay_payment_id,
      status: 'completed'
    });

    await payment.save();

    // Enroll user in course
    const user = await User.findById(req.user.userId);
    user.enrolledCourses.push({
      course: courseId,
      enrolledAt: new Date()
    });

    course.enrolledStudents.push({
      user: req.user.userId,
      enrolledAt: new Date()
    });

    await user.save();
    await course.save();

    res.json({ message: 'Payment successful and enrolled in course' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify Stripe payment
router.post('/verify-stripe', auth, async (req, res) => {
  try {
    const { paymentIntentId, courseId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ message: 'Payment not successful' });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Create payment record
    const payment = new Payment({
      user: req.user.userId,
      course: courseId,
      amount: course.price,
      paymentMethod: 'stripe',
      paymentId: paymentIntentId,
      status: 'completed'
    });

    await payment.save();

    // Enroll user in course
    const user = await User.findById(req.user.userId);
    user.enrolledCourses.push({
      course: courseId,
      enrolledAt: new Date()
    });

    course.enrolledStudents.push({
      user: req.user.userId,
      enrolledAt: new Date()
    });

    await user.save();
    await course.save();

    res.json({ message: 'Payment successful and enrolled in course' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user payments
router.get('/user-payments', auth, async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.userId })
      .populate('course', 'title thumbnail')
      .sort({ paymentDate: -1 });

    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
