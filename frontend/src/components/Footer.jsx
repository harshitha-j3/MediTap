import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10  mt-40 text-sm'>

        <div>
          <img className='mb-5 w-40' src="https://res.cloudinary.com/dchjyqudw/image/upload/v1761933718/main_logo_crop_1_aorpqs.png" alt="" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>This is a convenient and efficient platform designed to simplify the process of scheduling medical consultations. Users can browse through a list of verified doctors by specialty, location or availability and book appointments directly from their devices-anytime anywhere.</p>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>080-53-12345</li>
            <li>meditap@gmail.com</li>
          </ul>
        </div>

      </div>

      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025 @ MediTap - All Right Reserved.</p>
      </div>

    </div>
  )
}

export default Footer