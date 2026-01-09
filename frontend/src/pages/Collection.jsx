import { ShopContext } from "../context/ShopContext";
import React, { useContext, useEffect, useState } from 'react'
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem"

const Collection = () => {
  const { products, search } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [SubCategory, setSubCategory] = useState([]);
  const [sortOption, setSortOption] = useState('relevant');

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if (SubCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  }

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  }

  // Apply filter and sort when products, category, SubCategory, sortOption, or search changes
  useEffect(() => {
    if (!products || products.length === 0) {
      setFilterProducts([]);
      return;
    }

    let productsCopy = products.slice();

    // Filter by search query (case-insensitive matching on name and description)
    if (search && search.trim().length > 0) {
      const searchLower = search.toLowerCase().trim();
      productsCopy = productsCopy.filter(item =>
        (item.name && item.name.toLowerCase().includes(searchLower)) ||
        (item.description && item.description.toLowerCase().includes(searchLower)) ||
        (item.category && item.category.toLowerCase().includes(searchLower)) ||
        (item.subCategory && item.subCategory.toLowerCase().includes(searchLower))
      );
    }

    // Filter by category (case-insensitive matching)
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item =>
        category.some(cat =>
          item.category && item.category.toLowerCase() === cat.toLowerCase()
        )
      );
    }

    // Filter by subCategory
    if (SubCategory.length > 0) {
      productsCopy = productsCopy.filter(item =>
        SubCategory.some(subCat =>
          item.subCategory && item.subCategory.toLowerCase() === subCat.toLowerCase()
        )
      );
    }

    // Apply sorting
    switch (sortOption) {
      case 'Low-High':
        productsCopy.sort((a, b) => a.price - b.price);
        break;
      case 'High-Low':
        productsCopy.sort((a, b) => b.price - a.price);
        break;
      case 'relevant':
      default:
        // Sort by bestseller first, then by date (newest first)
        productsCopy.sort((a, b) => {
          if (a.bestseller && !b.bestseller) return -1;
          if (!a.bestseller && b.bestseller) return 1;
          return (b.date || 0) - (a.date || 0);
        });
        break;
    }

    setFilterProducts(productsCopy);
  }, [products, category, SubCategory, sortOption, search]);

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* filter option */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt='' />
        </p>
        
        {/* categories Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden sm:block'}`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Men'} onChange={toggleCategory} /> Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory} /> Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory} /> Kids
            </p>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden sm:block'}`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubCategory} /> Topwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory} /> Bottomwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory} /> Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1">
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          {/* product sort */}
          <select
            className='border-2 border-gray-300 px-2 text-sm rounded cursor-pointer'
            value={sortOption}
            onChange={handleSortChange}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="Low-High">Sort: Low to High</option>
            <option value="High-Low">Sort: High to Low</option>
          </select>
        </div>

        {/* map product */}
        <div className='grid grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-4 gap-y-6'>
          {
            filterProducts.map((item, index) => (
              <ProductItem key={index} name={item.name} _id={item._id} price={item.price} image={item.image} />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Collection