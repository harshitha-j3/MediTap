import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
            <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
        </div>
        <div className='my-10 flex flex-col md:flex-row gap-12'>
            <img className='w-full md:max-w-[360px]' src="https://res.cloudinary.com/dchjyqudw/image/upload/v1761836126/About_zib1xb.png" alt="" />
            <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
                <p>Welcome to MEDITAP, your trusted partner in managing your healthcare needs conveninently and efficiently. Where we understand the challenges, individuals face when it comes to scheduling doctor appointments and managing their health records. </p>
                <p>MEDITAP is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the advanced to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care. this app is here to support you every step of the way. </p>
                <b className='text-gray-800'>OUR VISION</b>
                <p>Our vision at MediTap, is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when your in need.. </p>
            </div>
        </div>
        <div className='text-xl my-4'>
            <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>
        <div className='flex flex-col md:flex-row mb-20'>
            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>Efficiency:</b>
                <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
            </div>
            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>Convenience:</b>
                <p>Access to a network of trusted healthcare professionals at your location.</p>
            </div>
            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>Personalization:</b>
                <p>Tailored recommendations and remainders to help you stay updated of your health.</p>
            </div>
        </div>
    </div>
  )
}

export default About