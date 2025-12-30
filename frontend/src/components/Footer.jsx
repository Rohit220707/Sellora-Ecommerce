import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (

    <div>
    <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gao-14 my-10 mt-40 text -sm'>

        <div>
            <img src={assets.logo} className='mb-5 w-32' alt=''/>
            <p className='w-full md:w-2/3 text-gray-600'>We offer high-quality products at affordable prices, carefully selected to meet your everyday needs. Shop with confidence and enjoy secure payments, fast delivery, and reliable customer support.</p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className='tetx-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1-212-456-7855</li>
                <li>Contact@e-commerce.com</li>
            </ul>
        </div>
    </div>

        <div>
           <hr/>
           <p className='py-5 text-sm text-center'>Copyright 2024@ e-commerce.com - All rights reserved.</p>
        </div>

      
    </div>
  )
}

export default Footer
