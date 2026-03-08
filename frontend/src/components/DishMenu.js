import React, { useState, useEffect } from 'react';
import { dishAPI } from '../utils/api';
import { Star, Search, Filter, ShoppingCart } from 'lucide-react';
import '../styles/DishMenu.css';

const DishMenu = () => {
  const [dishes, setDishes] = useState([]);
  const [filteredDishes, setFilteredDishes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await dishAPI.getActive();
      
      if (response.data.success) {
        const dishesData = response.data.data;
        setDishes(dishesData);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(dishesData.map(dish => dish.category))];
        setCategories(uniqueCategories);
        
        // Filter dishes
        filterDishes(dishesData, 'all', '');
      } else {
        setError('Failed to load dishes');
      }
    } catch (err) {
      console.error('Error fetching dishes:', err);
      setError('Error loading dishes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filterDishes = (dishesData, category, search) => {
    let filtered = dishesData;

    // Filter by category
    if (category !== 'all') {
      filtered = filtered.filter(dish => dish.category === category);
    }

    // Filter by search query
    if (search.trim()) {
      filtered = filtered.filter(dish =>
        dish.name.toLowerCase().includes(search.toLowerCase()) ||
        dish.description.toLowerCase().includes(search.toLowerCase()) ||
        (dish.tags && dish.tags.some(tag => 
          tag.toLowerCase().includes(search.toLowerCase())
        ))
      );
    }

    setFilteredDishes(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    filterDishes(dishes, category, searchQuery);
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    filterDishes(dishes, selectedCategory, query);
  };

  const renderStarRating = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    return (
      <div className="star-rating">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`star ${
              i < fullStars
                ? 'filled'
                : i === fullStars && hasHalfStar
                ? 'half'
                : 'empty'
            }`}
          />
        ))}
        <span className="rating-text">{rating.toFixed(1)}</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="dish-menu loading">
        <div className="loading-spinner">Loading menu...</div>
      </div>
    );
  }

  return (
    <div className="dish-menu">
      <div className="menu-header">
        <h2 className="menu-title">
          <ShoppingCart size={28} />
          Available Dishes
        </h2>
        <p className="menu-subtitle">Browse and select from our delicious menu</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="menu-controls">
        {/* Search Bar */}
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search dishes by name or tag..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <Filter size={20} className="filter-icon" />
          <div className="category-buttons">
            <button
              className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="results-info">
        <p>{filteredDishes.length} dish(es) found</p>
      </div>

      {/* Dishes Grid */}
      <div className="dishes-grid">
        {filteredDishes.length > 0 ? (
          filteredDishes.map(dish => (
            <div key={dish._id} className="dish-card">
              {dish.imageUrl && (
                <div className="dish-image">
                  <img src={dish.imageUrl} alt={dish.name} />
                </div>
              )}
              <div className="dish-content">
                <div className="dish-header">
                  <h3 className="dish-name">{dish.name}</h3>
                  <div className="dish-rating">
                    {renderStarRating(dish.rating || 0)}
                  </div>
                </div>

                <p className="dish-description">{dish.description}</p>

                <div className="dish-tags">
                  {dish.tags && dish.tags.map(tag => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="dish-footer">
                  <div className="dish-price">
                    <span className="currency">₹</span>
                    <span className="amount">{dish.price}</span>
                  </div>
                  <button className="order-btn">
                    <ShoppingCart size={18} />
                    Add to Order
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <p>No dishes found matching your search.</p>
            <button 
              className="reset-btn"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                filterDishes(dishes, 'all', '');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DishMenu;
