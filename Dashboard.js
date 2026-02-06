import '../App.css';
import HomeContent from '../components/HomeContent'
import Navbar from '../components/Navbar';

function  Dashboard() {
  return (
    <div className="App">
      <Navbar/>
      <h5>Welcome {localStorage.getItem('name')} </h5>
      <HomeContent content_data="Dashboard"/>
    </div>
  );
}

export default Dashboard;
