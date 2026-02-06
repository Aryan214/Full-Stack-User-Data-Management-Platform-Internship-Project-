import LoremIpsum from 'react-lorem-ipsum';
import '../App.css';
import Navbar from '../components/Navbar';

function About() {
  return (
    <div className="App">
      <Navbar />
      <div className="content2">
        <h1>This is who we Are</h1>
        <h5><LoremIpsum p={5} /></h5>
      </div>
    </div>
  );
}

export default About;