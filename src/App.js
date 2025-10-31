
import './App.css';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextForm from './Components/TextForm';

function App() {
  return (
    <>
    <Navbar title="TextUtils2" aboutText="About TextUtils"/>
     <div className="container my-3"> 
      <TextForm heading="Enter the text to analyze below"/>
      </div> 
      <About/>
   
    </> 
  );
}

export default App;
