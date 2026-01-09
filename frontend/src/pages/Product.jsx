import RelatedProducts from '../components/RelatedProducts';
import { assets } from '../assets/assets';
import { ShopContext } from '../context/ShopContext';
import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const Product = () => {

  const { productId } = useParams();
  const { products, currency ,addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const fetchProductData = () => {
      
      products.map((item) => {
        if (item._id === productId) {
          setProductData(item);
          setImage(item.image[0]);
          return null;
        }
      });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity duration-500 opacity-100'>
      <div className='flex gap-12 flex-col sm:flex-row'>
        
        {/* Images */}
        <div className='flex-1 flex flex-col-reverse sm:flex-row gap-3'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll sm:w-[20%]'>
            {productData.image.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={productData.name}
                onClick={() => setImage(img)}
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
              />
            ))}
          </div>
          <div className='sm:w-[80%]'>
            <img src={image} className='w-full' />
          </div>
        </div>

        {/* Info */}
        <div className='flex-1'>
          <h1 className='text-2xl font-medium'>{productData.name}</h1>

          <div className='flex items-center gap-1 mt-2'>
            {[...Array(5)].map((_, i) => (
              <img key={i} src={assets.star_icon} className='w-3' />
            ))}
            <p className='pl-2'>(123)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>
            {currency}{productData.price}
          </p>

          <p className='mt-5 text-gray-500 md:w-4/5'>
            {productData.description}
          </p>

          {/* Size */}
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 ${
                    item === size ? 'border-orange-500' : 'bg-gray-100'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>
            ADD TO CART
          </button>
          <hr className='mt-8 sm:w-4/5'/>
          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original Product.</p>
            <p>Cash Pn Delivery is Available on This Product.</p>
            <p>Easy return and exchange policy within 7 days.</p>

          </div>
        </div>
      </div>

      {/* Description & reviews section*/}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 text-sm'>Description</b>
          <p className='border px-5 text-sm'>Reviews(122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>An E-commerce websites is an platform where businesses can sell their products online.</p>
          <p>E-commerce websites typically display products or services along with their prices and descriptions.</p>
        </div>
      </div>

      {/* Related Products Section */}

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) :<div className='opacity-0'></div>;
};

export default Product;
