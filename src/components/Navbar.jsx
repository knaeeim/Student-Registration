import React, { useContext, useEffect } from "react";
import { Link, NavLink } from "react-router";
import { StudentContext } from "../context/studentContext";

const Navbar = () => {

    const { activeLink, setActiveLink } = useContext(StudentContext);

    const navtext = [
        { path: "/", label: "Home", icon: "🏠" },
        {
            path: "/studentRegistration",
            label: "Student Registration",
            icon: "📝",
        },
        { path: "/studentsLists", label: "Students Lists", icon: "📋" },
    ];

    useEffect(() => {

    }, [activeLink])

    const navlinks = (
        <>
            <div className="md:inline-flex flex flex-col md:flex-row bg-slate-300 md:rounded-full p-1.5 space-x-1 text-white">
                {navtext.map((link) => (
                    <Link
                        to={link.path}
                        key={link.path}
                        onClick={() => setActiveLink(link.path)}
                        className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${ activeLink === link.path ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md" : "text-slate-800 hover:text-gray-900" }`}
                    >
                        <span className="flex items-center space-x-2">
                            <span>{link.icon}</span>
                            <span className="hidden sm:inline">
                                {link.label}
                            </span>
                        </span>
                    </Link>
                ))}
            </div>
        </>
    );

    return (
        <div>
            <div className="navbar bg-slate-400 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                {" "}
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />{" "}
                            </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu dropdown-content bg-base-100 rounded-box z-1 mt-3 p-2 shadow">
                            {navlinks}
                        </ul>
                    </div>
                    <h1 className="md:text-2xl font-bold text-black ml-5">
                        Student Registration Portal
                    </h1>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">{navlinks}</ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Button</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
