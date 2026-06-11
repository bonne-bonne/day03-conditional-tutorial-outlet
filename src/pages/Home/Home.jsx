import { Link } from 'react-router';
import '../../App.css';

export default function Home() {
  return (
    <div>
        <h1>Home Page</h1>
        <Link to='/student-dashboard'>Student Dashboard</Link>
        <Link to='/student-dashboard/instructions'>Instructions</Link>
    </div>
  )
}