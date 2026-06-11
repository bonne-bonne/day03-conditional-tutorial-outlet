import { createBrowserRouter } from "react-router";

// ===== Component Imports ====== //
import Home from "./pages/Home/Home";
import StudentDashboard from "./pages/StudentDashboard/StudentDashboard";
import LearningObjectives from "./pages/StudentDashboard/components/LearningObjectives";
import Instructions from "./pages/StudentDashboard/components/Instructions";
import VideoTutorial from "./pages/StudentDashboard/components/VideoTutorial";

const router = createBrowserRouter([
    {
        path: '/',
        Component: Home
    },
    {
        path: '/student-dashboard',
        Component: StudentDashboard,
        children: [
            {
                index: true,
                Component: LearningObjectives
            },
            {
                path: 'learning-objectives',
                Component: LearningObjectives
            },
            {
                path: 'instructions',
                Component: Instructions
            },
            {
                path: 'video-tutorial',
                Component: VideoTutorial
            },
        ]
    },
])

export default router;