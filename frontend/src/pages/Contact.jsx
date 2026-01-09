import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>

      {/* Title */}
      <div className="text-center text-2xl pt-20 border-t">
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      {/* Content */}
      <div className="my-16 flex flex-col md:flex-row items-center justify-center gap-14 px-6 md:px-16 mb-28">

        {/* Image */}
        <img
          className="w-full md:max-w-[480px] rounded-lg object-cover"
          src={assets.contact_img}
          alt="Contact"
        />

        {/* Text */}
        <div className="flex flex-col justify-center items-start gap-5 md:w-1/2">
          
          <h3 className="font-semibold text-xl text-gray-700">
            Our Store
          </h3>

          <p className="text-gray-500 leading-6">
            54709 William Station <br />
            Suite 350, Washington, USA
          </p>

          <p className="text-gray-500 leading-6">
            Tel: (453) 666-7654 <br />
            Email: admin@forever.com
          </p>

          <h3 className="font-semibold text-xl text-gray-700 pt-2">
            Careers at Forever
          </h3>

          <p className="text-gray-500">
            Learn more about our teams and current job openings.
          </p>

          <button className="
            border border-black px-8 py-3 text-sm
            hover:bg-black hover:text-white
            transition-all duration-300
          ">
            Explore Jobs
          </button>
        </div>

      </div>

      <NewsletterBox />
    </div>
  )
}

export default Contact
