import React, { useContext } from "react";
import { StudentContext } from "../context/studentContext";

const StudentList = () => {
    const { allStudents } = useContext(StudentContext);

    return (
        <div className="min-h-screen bg-gray-100 py-10">
            {allStudents.length === 0 ? (
                <h2 className="text-3xl font-semibold text-center text-gray-600 mt-20">
                    No students registered yet.
                </h2>
            ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold mb-10 text-center text-gray-800">
                        Registered Students
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                        {allStudents.map((student, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
                                {/* Avatar */}
                                <div className="flex items-center justify-center mb-4">
                                    <img src={student.studentPhoto} alt={`${student.firstName} ${student.lastName}`} className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold object-cover" />
                                </div>

                                {/* Student Info */}
                                <div className="text-center">
                                    <h3 className="text-xl font-semibold text-gray-800">
                                        {student.firstName} {student.lastName}
                                    </h3>

                                    {student.email && (
                                        <p className="text-gray-500 mt-1 text-sm">
                                            {student.email}
                                        </p>
                                    )}

                                    {student.department && (
                                        <p className="text-gray-800 mt-1 text-sm">
                                            {student.department}
                                        </p>
                                    )}

                                    {student.course && (
                                        <span className="inline-block mt-3 px-4 py-1 text-sm rounded-full bg-indigo-100 text-indigo-600 font-medium">
                                            {student.course}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentList;
