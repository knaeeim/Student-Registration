import { createBrowserRouter } from "react-router";
import RootLayout from "../components/RootLayout";
import Home from "../components/Home";
import ReistrationForm from "../components/ReistrationForm";
import StudentList from "../components/StudentList";


export const router = createBrowserRouter([
    {
        path : '/', 
        element : <RootLayout/>,
        children : [
            {
                index : true, 
                element : <Home/>
            }, 
            {
                path : '/studentRegistration', 
                element : <ReistrationForm/>
            }, 
            {
                path : '/studentsLists',
                element : <StudentList/>
            }

        ]

    }
])