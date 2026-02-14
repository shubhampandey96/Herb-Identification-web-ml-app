import React from 'react'
import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
    const navigate = useNavigate();
    return (
        <div className='flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-green-200 via-teal-200 to-blue-300 text-gray-800 p-4'>
            <div className='text-center bg-white/40 backdrop-blur-lg rounded-xl mb-1 p-8 md:p-12 max-w-lg w-full shadow-xl transform transition-all duration-500 ease-in-out scale-95 hover:scale-100'>
                <h1 className='text-4xl md:text-5xl font-extrabold mb-4'>
                    Welcome to <span className='text-green-700'>Herb AI</span>
                </h1>
                <p className='text-lg md:text-xl mb-8 opacity-90'>
                    Your powerful platform for Plant Identification and its specification.
                </p>
                <div className='flex flex-col sm:flex-row justify-center gap-4'>
                    <button
                        className='bg-green-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-green-700 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400'
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </button>
                    <button
                        className='border-2 border-green-600 text-green-700 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-green-100 transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-300'
                        onClick={() => navigate('/register')}
                    >
                        Register
                    </button>
                </div>
            </div>
            <div className='text-center mt-4'>
                <p className='text-sm opacity-80'>
                    This Project was Created by <span className='text-green-700'>Shubham Pandey</span>.
                </p>
            </div>
            <footer className='mt-12 text-sm opacity-80'>
                &copy; {new Date().getFullYear()} Herb AI Platform. All rights reserved.
            </footer>
        </div>
    )
}

export default WelcomePage;
