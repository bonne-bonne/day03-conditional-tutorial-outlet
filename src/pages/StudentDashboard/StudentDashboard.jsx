import { Outlet, Link, NavLink, useLocation } from 'react-router';
import styles from './StudentDashboard.module.css';

export default function StudentDashboard() {
    console.log(useLocation())

     const location = useLocation();

    if(location.pathname.includes('student-dashboard')){
        console.log("We are in the studentDashboard component")
    }

  return (
    <div>
        <h2>StudentDashboard Page</h2>
        <Link to='/'><button>Home</button></Link>

        {/* <nav style={{backgroundColor: 'deepskyblue', color: "black", borderRadius: "5px", margin: "20px"}}>
            <Link to='learning-objectives'><button>Learning Objectives</button></Link>
            <Link to='instructions'><button>Instructions</button></Link>
            <Link to='video-tutorial'><button>Video Tutorials</button></Link>
        </nav> */}

        {/* Using NavLinks instead */}
        <nav style={{backgroundColor: 'deepskyblue', color: "black", borderRadius: "5px", margin: "20px"}}>
            <NavLink to='learning-objectives' className={({isActive}) => (isActive ? `${styles.btn} ${styles.active}` : styles.btn)}><button>Learning Objectives</button></NavLink>
            <NavLink to='instructions' className={({isActive}) => (isActive ? `${styles.btn} ${styles.active}` : styles.btn)}><button>Instructions</button></NavLink>
            <NavLink to='video-tutorial' className={({isActive}) => (isActive ? `${styles.btn} ${styles.active}` : styles.btn)}><button>Video Tutorials</button></NavLink>
        </nav>

        <br /><br />

        {/* Display the child components/nested routes here */}
        <div style={{backgroundColor: 'skyblue', color: "black", borderRadius: "10px", height: "20vh"}}>
            <Outlet />
        </div>

    </div>
  )
}