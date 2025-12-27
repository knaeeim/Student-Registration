import React, { useContext} from "react";
import { StudentContext } from "../context/studentContext";

const ReistrationForm = () => {

    const {handleCheckboxChange, handleInputChange, handleSubmit, formData, allStudents} = useContext(StudentContext);

    console.log(allStudents);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 text-black">
            <div className="max-w-3xl mx-auto bg-slate-400 rounded-lg shadow-xl p-8">
                <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                    Student Registration Form
                </h1>

                <div className="space-y-6">
                    {/* Roll Number */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Roll no. :
                            </span>
                        </label>
                        <input
                            type="text"
                            name="rollNo"
                            value={formData.rollNo}
                            onChange={handleInputChange}
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* Student Name */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Student name :
                            </span>
                        </label>
                        <div className="flex gap-3">
                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                className="input input-bordered flex-1 bg-white"
                            />
                            <span className="flex items-center text-xl">-</span>
                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                className="input input-bordered flex-1 bg-white"
                            />
                        </div>
                    </div>

                    {/* Father's Name */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Father's name :
                            </span>
                        </label>
                        <input
                            type="text"
                            name="fatherName"
                            value={formData.fatherName}
                            onChange={handleInputChange}
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* Date of Birth */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Date of birth :
                            </span>
                        </label>
                        <div className="flex gap-3 items-center flex-wrap">
                            <input
                                type="text"
                                name="day"
                                placeholder="Day"
                                value={formData.day}
                                onChange={handleInputChange}
                                className="input input-bordered w-20 bg-white"
                                maxLength="2"
                            />
                            <span className="text-xl">-</span>
                            <input
                                type="text"
                                name="month"
                                placeholder="Month"
                                value={formData.month}
                                onChange={handleInputChange}
                                className="input input-bordered w-24 bg-white"
                                maxLength="2"
                            />
                            <span className="text-xl">-</span>
                            <input
                                type="text"
                                name="year"
                                placeholder="Year"
                                value={formData.year}
                                onChange={handleInputChange}
                                className="input input-bordered w-28 bg-white"
                                maxLength="4"
                            />
                            <span className="text-gray-600 italic">
                                (DD-MM-YYYY)
                            </span>
                        </div>
                    </div>

                    {/* Mobile Number */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Mobile no. :
                            </span>
                        </label>
                        <div className="flex gap-3 items-center">
                            <span className="px-4 py-3 bg-white border border-gray-300 rounded-lg">
                                +880
                            </span>
                            <span className="text-xl">-</span>
                            <input
                                type="tel"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleInputChange}
                                className="input input-bordered flex-1 bg-white"
                                maxLength="10"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Email id :
                            </span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* Password */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Password :
                            </span>
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* Gender */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Gender :
                            </span>
                        </label>
                        <div className="flex gap-6">
                            <label className="label cursor-pointer gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={formData.gender === "Male"}
                                    onChange={handleInputChange}
                                    className="radio radio-primary"
                                />
                                <span className="label-text text-lg">Male</span>
                            </label>
                            <label className="label cursor-pointer gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={formData.gender === "Female"}
                                    onChange={handleInputChange}
                                    className="radio radio-primary"
                                />
                                <span className="label-text text-lg">
                                    Female
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* Department */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Department :
                            </span>
                        </label>
                        <div className="flex flex-wrap gap-6">
                            {["Computer Science & Technology", "Telecommunication Technology"].map(
                                (dept) => (
                                    <label
                                        key={dept}
                                        className="label cursor-pointer gap-2">
                                        <input
                                            type="checkbox"
                                            checked={formData.department.includes(
                                                dept
                                            )}
                                            onChange={() =>
                                                handleCheckboxChange(dept)
                                            }
                                            className="checkbox checkbox-primary"
                                        />
                                        <span className="label-text text-lg">
                                            {dept}
                                        </span>
                                    </label>
                                )
                            )}
                        </div>
                    </div>

                    {/* Course */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Course :
                            </span>
                        </label>
                        <select
                            name="course"
                            value={formData.course}
                            onChange={handleInputChange}
                            className="select select-bordered w-full bg-white">
                            <option value="">
                                ---------------------- Select Current Course's
                                ----------------------
                            </option>
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year">2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="4th Year">4th Year</option>
                        </select>
                    </div>

                    {/* Student Photo */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Student photo Link:
                            </span>
                        </label>
                        <input
                            type="text"
                            name="studentPhoto"
                            value={formData.studentPhoto}
                            onChange={handleInputChange}
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* City */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                City :
                            </span>
                        </label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* Address */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-lg font-semibold">
                                Address :
                            </span>
                        </label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            className="textarea textarea-bordered h-24 w-full bg-white"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-center pt-4">
                        <button
                            onClick={handleSubmit}
                            className="btn btn-primary px-8">
                            Register
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReistrationForm;
