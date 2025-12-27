import React, { useContext } from 'react';
import { Link } from 'react-router';
import { StudentContext } from '../context/studentContext';

const Home = () => {

    const { setActiveLink } = useContext(StudentContext);

    const features = [
        {
            icon: "📝",
            title: "Easy Registration",
            description: "Quick and simple student registration process with all necessary details"
        },
        {
            icon: "📊",
            title: "Student Management",
            description: "Efficiently manage and track all student records in one place"
        },
        {
            icon: "🔍",
            title: "Quick Search",
            description: "Find student information instantly with powerful search features"
        },
        {
            icon: "📈",
            title: "Analytics",
            description: "Track enrollment trends and generate comprehensive reports"
        }
    ];

    const stats = [
        { number: "500+", label: "Students Enrolled" },
        { number: "5", label: "Departments" },
        { number: "50+", label: "Courses Available" },
        { number: "98%", label: "Success Rate" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="text-center space-y-8">
                        {/* Main Heading */}
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-7xl font-bold">
                                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Welcome to
                                </span>
                            </h1>
                            <h2 className="text-4xl md:text-6xl font-bold text-gray-800">
                                Student Portal
                            </h2>
                        </div>

                        {/* Subtitle */}
                        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
                            Your comprehensive solution for student registration and management
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                            <Link to="/studentRegistration" onClick={() => setActiveLink('/studentRegistration')} className="btn btn-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none hover:scale-105 transform transition-all duration-300 shadow-lg">
                                <span className="text-xl">📝</span>
                                Register Now
                            </Link>
                            <Link to="/studentsLists" onClick={() => setActiveLink('/studentsLists')} className="btn btn-lg btn-outline hover:scale-105 transform transition-all duration-300 text-black hover:text-white">
                                <span className="text-xl">📋</span>
                                View Students
                            </Link>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-50 blur-xl"></div>
                    <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-50 blur-xl"></div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div 
                            key={index}
                            className="bg-white rounded-2xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300"
                        >
                            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                {stat.number}
                            </div>
                            <div className="text-gray-600 mt-2 font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        Why Choose Our Portal?
                    </h3>
                    <p className="text-gray-600 text-lg">
                        Everything you need to manage student information efficiently
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div 
                            key={index}
                            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-5xl mb-4">{feature.icon}</div>
                            <h4 className="text-xl font-bold text-gray-800 mb-2">
                                {feature.title}
                            </h4>
                            <p className="text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Departments Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl shadow-2xl p-8 md:p-12 text-black">
                    <div className="text-center space-y-6">
                        <h3 className="text-3xl md:text-4xl font-bold">
                            Available Departments
                        </h3>
                        <div className="flex flex-wrap justify-center gap-4 mt-8">
                            {['CSE', 'IT', 'ECE', 'Civil', 'Mechanical'].map((dept, index) => (
                                <div 
                                    key={index}
                                    className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full font-semibold text-lg hover:bg-opacity-30 transition-all duration-300 cursor-pointer"
                                >
                                    {dept}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                    <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
                        Quick Actions
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="card bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg hover:shadow-xl transition-all duration-300">
                            <div className="card-body items-center text-center">
                                <div className="text-5xl mb-4">👤</div>
                                <h4 className="card-title text-gray-800">Add Student</h4>
                                <p className="text-gray-600">Register a new student quickly</p>
                                <button className="btn btn-primary mt-4">Get Started</button>
                            </div>
                        </div>
                        <div className="card bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg hover:shadow-xl transition-all duration-300">
                            <div className="card-body items-center text-center">
                                <div className="text-5xl mb-4">🔍</div>
                                <h4 className="card-title text-gray-800">Search Student</h4>
                                <p className="text-gray-600">Find student records instantly</p>
                                <button className="btn btn-secondary mt-4">Search Now</button>
                            </div>
                        </div>
                        <div className="card bg-gradient-to-br from-pink-50 to-pink-100 shadow-lg hover:shadow-xl transition-all duration-300">
                            <div className="card-body items-center text-center">
                                <div className="text-5xl mb-4">📊</div>
                                <h4 className="card-title text-gray-800">View Reports</h4>
                                <p className="text-gray-600">Access comprehensive analytics</p>
                                <button className="btn btn-accent mt-4">View Reports</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center space-y-6 pb-12">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Ready to Get Started?
                    </h3>
                    <p className="text-gray-600 text-lg">
                        Join hundreds of students already registered in our portal
                    </p>
                    <button className="btn btn-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white border-none hover:scale-105 transform transition-all duration-300 shadow-lg">
                        Register Your Student Today
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;