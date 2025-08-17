const express = require('express');
const router = express.Router();
const Pizza = require('../models/Pizza');

// GET /api/pizzas - Get all pizzas
router.get('/', async (req, res) => {
  try {
    const { category, featured, available } = req.query;
    let filter = {};
    
    if (category) filter.category = category;
    if (featured !== undefined) filter.featured = featured === 'true';
    if (available !== undefined) filter.available = available === 'true';
    
    const pizzas = await Pizza.find(filter).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: pizzas.length,
      data: pizzas
    });
  } catch (error) {
    console.error('Error fetching pizzas:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching pizzas',
      error: error.message
    });
  }
});

// GET /api/pizzas/:id - Get single pizza
router.get('/:id', async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    
    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: 'Pizza not found'
      });
    }
    
    res.json({
      success: true,
      data: pizza
    });
  } catch (error) {
    console.error('Error fetching pizza:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid pizza ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching pizza',
      error: error.message
    });
  }
});

// POST /api/pizzas - Create new pizza (Admin only - for now public for testing)
router.post('/', async (req, res) => {
  try {
    const pizza = new Pizza(req.body);
    await pizza.save();
    
    res.status(201).json({
      success: true,
      message: 'Pizza created successfully',
      data: pizza
    });
  } catch (error) {
    console.error('Error creating pizza:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while creating pizza',
      error: error.message
    });
  }
});

// PUT /api/pizzas/:id - Update pizza
router.put('/:id', async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: 'Pizza not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Pizza updated successfully',
      data: pizza
    });
  } catch (error) {
    console.error('Error updating pizza:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid pizza ID'
      });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: Object.values(error.errors).map(err => err.message)
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while updating pizza',
      error: error.message
    });
  }
});

// DELETE /api/pizzas/:id - Delete pizza
router.delete('/:id', async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndDelete(req.params.id);
    
    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: 'Pizza not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Pizza deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting pizza:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid pizza ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while deleting pizza',
      error: error.message
    });
  }
});

module.exports = router;