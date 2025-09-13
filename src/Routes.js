import App from "./App";
import Home from "./Pages/Home/Home";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import NotFound from "./Shared/NotFound";
import Archives from "./Pages/Home/Archives";
import Announcements from "./Pages/Home/Announcements";
import Manuscript from "./Pages/Home/Manuscript";
import JournalDetails from "./Pages/Journal/JournalDetails";
import EditorialBoard from "./Pages/Sidebar/EditorialBoard";
import AuthorGuidelines from "./Pages/Sidebar/AuthorGuidelines";
import PeerReviewProcess from "./Pages/Sidebar/PeerReviewProcess";
import AimsScope from "./Pages/Sidebar/AimsScope";
import ContactUs from "./Pages/Home/ContactUs";
import About from "./Pages/Home/About";
import Search from "./Pages/Home/Search";
import { createBrowserRouter } from "react-router-dom";
import Room1 from "./Pages/Rooms/Room1"; 
import Room2 from "./Pages/Rooms/Room2"; 
import Room3 from "./Pages/Rooms/Room3"; 
import Room4 from "./Pages/Rooms/Room4"; 
import Room5 from "./Pages/Rooms/Room5";
export const Routes = createBrowserRouter([
    
    {
        path: "",
        element: <App/> ,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/home",
                element: <Home/>
            },
            {
                path: "/:id",
                element: <JournalDetails/>
            },
            {
                path: "/archives",
                element: <Archives/>
            },
            {
                path: "/announcements",
                element: <Announcements/>
            },
            {
                path: "/manuscript",
                element: <Manuscript/>
            },
            {
                path: "/search",
                element: <Search/>
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                path: "/register",
                element: <Register/>
            },
            {
                path: "/editorial-board",
                element: <EditorialBoard/>
            },
            {
                path: "/author-guidelines",
                element: <AuthorGuidelines/>
            },
            {
                path: "/peer-review-process",
                element: <PeerReviewProcess/>
            },
            {
                path: "/aims-scope",
                element: <AimsScope/>
            },
            {
                path: "/contact-us",
                element: <ContactUs/>
            },
            {
                path: "/about",
                element: <About/>
            },
            {
                path: "/room1",
                element: <Room1 />
            },
            {
                path: "/room2",
                element: <Room2 />
            },
            {
                path: "/room3",
                element: <Room3 />
            },
            {
                path: "/room4",
                element: <Room4 />
            },
            {
                path: "/room5",
                element: <Room5 />
            },
        ],
    },
    {
        path: "*",
        element: <NotFound/>,
    }
]);