import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.svg'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: doc1,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'As a trusted General Physician, Dr. Richard James is committed to delivering personalized and holistic care, focusing on prevention, early detection, and effective treatment to help patients lead healthier lives. He strives to create a comfortable and supportive environment where patients feel heard, valued, and cared for.',
        fees: 350,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: doc2,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Emily Larson is a dedicated Gynecologist committed to providing comprehensive women’s healthcare, with a strong focus on preventive care, accurate diagnosis, and advanced treatment strategies. She also emphasizes patient education and continuous support, helping women make informed decisions about their health at every stage of life.',
        fees: 800,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Sarah Patel',
        image: doc3,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'As a caring Dermatologist, Dr. Sarah Patel is committed to helping patients achieve healthy and radiant skin through prevention, early detection, and advanced treatments. She creates a supportive environment where patients feel confident, informed, and comfortable while receiving the best possible care for their skin needs.',
        fees: 550,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: doc4,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'As a compassionate Pediatrician, Dr. Christopher Lee is devoted to caring for children’s health through prevention, early detection, and effective treatment. He creates a warm and supportive environment, working closely with parents to nurture every child’s growth, development, and long-term wellness.',
        fees: 400,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: doc5,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Jennifer Garcia is a skilled Neurologist dedicated to diagnosing and treating a wide range of neurological disorders with precision and care. She emphasizes preventive strategies, early detection, and advanced treatment methods, while also guiding patients and families through long-term neurological care and management.',
        fees: 650,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc6',
        name: 'Dr. Andrew Williams',
        image: doc6,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'As a caring Neurologist, Dr. Andrew Williams is committed to helping patients overcome neurological challenges through prevention, early detection, and effective treatments. He provides personalized care in a supportive environment, guiding patients and their families toward better brain and nervous system health.',
        fees: 600,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc7',
        name: 'Dr. Christopher Davis',
        image: doc7,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Christopher Davis is a dedicated General Physician committed to providing holistic healthcare, with a focus on preventive medicine, accurate diagnosis, and effective treatment strategies. He also emphasizes patient education and long-term wellness, ensuring continuous support for a healthier lifestyle.',
        fees: 500,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc8',
        name: 'Dr. Timothy White',
        image: doc8,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'As a compassionate Gynecologist, Dr. Timothy White is committed to delivering personalized care for women at every stage of life. He focuses on prevention, early detection, and effective treatment, while creating a supportive environment where patients feel comfortable, informed, and valued.',
        fees: 700,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc9',
        name: 'Dr. Ava Mitchell',
        image: doc9,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Dr. Ava Mitchell is an experienced Dermatologist dedicated to providing advanced care for a wide range of skin, hair, and nail conditions. She focuses on preventive dermatology, accurate diagnosis, and effective treatment, while also promoting long-term skin health through patient education and continuous care.',
        fees: 550,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc10',
        name: 'Dr. Jeffrey King',
        image: doc10,
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'As a compassionate Pediatrician, Dr. Jeffrey King is devoted to nurturing children’s health through prevention, early detection, and advanced treatments. He works closely with parents to ensure every child’s growth, development, and wellness in a safe and supportive environment.',
        fees: 400,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc11',
        name: 'Dr. Zoe Kelly',
        image: doc11,
        speciality: 'Gastroenterologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Zoe Kelly is an experienced Gastroenterologist dedicated to diagnosing and treating a wide range of digestive system disorders. She focuses on preventive care, precise diagnosis, and advanced treatment methods, while also emphasizing patient education and lifestyle management for long-term digestive health.',
        fees: 500,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc12',
        name: 'Dr. Patrick Harris',
        image: doc12,
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. Patrick Harris is a skilled Neurologist dedicated to providing comprehensive care for patients with neurological conditions. He focuses on preventive care, precise diagnosis, and advanced treatment approaches, while also offering continuous support and guidance for managing complex brain and nervous system disorders.',
        fees: 350,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc13',
        name: 'Dr. Chloe Evans',
        image: doc13,
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'As a compassionate General Physician, Dr. Chloe Evans is devoted to providing personalized and holistic care. She works closely with her patients, focusing on prevention, early detection, and effective treatment, while guiding them toward healthier and more balanced lives.',
        fees: 350,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc14',
        name: 'Dr. Ryan Martinez',
        image: doc14,
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Ryan Martinez is a skilled Gynecologist dedicated to providing comprehensive women’s healthcare, with a strong focus on preventive care, accurate diagnosis, and advanced treatment methods. He also emphasizes patient education and long-term wellness, supporting women in making informed decisions about their reproductive and overall health.',
        fees: 660,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
    {
        _id: 'doc15',
        name: 'Dr. Amelia Hill',
        image: doc15,
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Year',
        about: 'Dr. Amelia Hill is an experienced Dermatologist dedicated to the prevention, diagnosis, and treatment of a wide range of skin, hair, and nail conditions. She emphasizes advanced treatment approaches, long-term skin health, and patient education, ensuring comprehensive care tailored to individual needs.',
        fees: 730,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, Bangalore'
        }
    },
]