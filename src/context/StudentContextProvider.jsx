import React, { useState } from 'react';
import { StudentContext } from './studentContext';

const StudentContextProvider = ({ children}) => {

    const [activeLink, setActiveLink] = useState('/');
    const [allStudents, setAllStudents] = useState([]);

    const [formData, setFormData] = useState({
        rollNo: "",
        firstName: "",
        lastName: "",
        fatherName: "",
        day: "",
        month: "",
        year: "",
        mobile: "",
        email: "",
        password: "",
        gender: "",
        department: [],
        course: "",
        city: "",
        address: "",
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCheckboxChange = (dept) => {
        setFormData((prev) => ({
            ...prev,
            department: prev.department.includes(dept)
                ? prev.department.filter((d) => d !== dept)
                : [...prev.department, dept],
        }));
    };

    const handleSubmit = () => {
        console.log("Form submitted:", formData);
        setAllStudents((prev) => [...prev, formData]);
        alert("Registration submitted successfully!");
    };

    const studentData = {
        handleInputChange, 
        handleCheckboxChange,
        handleSubmit, 
        formData, 
        setFormData, 
        allStudents, 
        activeLink, 
        setActiveLink
    }

    return (
        <StudentContext value={studentData}>
            {children}
        </StudentContext>
    );
};

export default StudentContextProvider;