import { useSelector } from "react-redux";
import { Link } from "react-router";

export default function RestHeader() {
    const counter = useSelector(state => state.cartslice.count);
    
    return (
        <div className="w-full bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo Section with white background handling */}
                <Link to="/" className="flex space-between">
                    <div className="bg-[#ff5200] p-1 rounded-md shadow-[0_0_0_1px_rgba(0,0,0,0.1)]">
                        <img 
                            src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png" 
                            alt="Swiggy Logo"
                            className="h-8 object-contain"
                        />
                    </div>
                </Link>

                {/* Cart Section */}
                <Link to="/Checkout" className="relative group">
                    <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                        <div className="relative">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className="h-7 w-7 text-gray-700 group-hover:text-orange-500" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            >
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" 
                                />
                            </svg>
                            
                            {/* Counter Badge */}
                            {counter > 0 && (
                                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                                    {counter > 9 ? "9+" : counter}
                                </span>
                            )}
                        </div>
                        <span className="text-gray-700 group-hover:text-orange-500 font-medium hidden sm:inline-block">Cart</span>
                    </div>
                </Link>
            </div>
        </div>
    );
}