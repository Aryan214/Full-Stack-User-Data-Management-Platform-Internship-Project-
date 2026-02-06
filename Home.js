import '../App.css';
import Heading1 from '../components/Heading1'
import HomeContent from '../components/HomeContent'

function  Home() {
  return (
    <div className="App">
      <Heading1/>
      <HomeContent content_data="Home Page" />
    </div>
  );
}

export default Home;