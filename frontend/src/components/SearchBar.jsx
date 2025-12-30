import { assets } from '../assets/assets';
import React, { useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const SearchBar = () => {

    const {search,setsearch,showSearch,setShowSearch}=useContext(ShopContext);
    const [visible, setVisible] = useState(false);
    const location = useLocation();

   
    useEffect(() => {
           if(location.pathname.includes('/collection')){
            setVisible(true);
           }
           else{
            setVisible(false);
           }
    },[location, search])
  return showSearch && visible ?(
    <div className='border-t border-b bg-gray-50 text-center py-3'>
      <div className='inline-flex items-center border border-gray-400 px-5 py-2 mx-3 rounded-full w-3/4 sm:w-1/2'>
      <input value={search} onChange={(e)=>setsearch(e.target.value)} placeholder='Search...' className='flex-1 outline-none bg-inherit text-sm' type='text'/>
      <img className='w-4' src={assets.search_icon} alt='search icon'/>
      </div>
      <img onClick={()=>setShowSearch(false)} className='inline w-3 cursor-pointer ml-2' src={assets.cross_icon} alt='close icon'/>
    </div>
  ) : null
}

export default SearchBar
