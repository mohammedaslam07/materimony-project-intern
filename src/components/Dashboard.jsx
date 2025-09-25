
// import Navbar from '../components/Navbar';
import Navbar1 from './Navbar1';
import Navbar2 from './Navbar2';
import Banner from '../components/Banner';
import Search from '../components/search';
import About from '../components/About';
import Recentlyadd from './matches';
import SuccessStry from './SuccesStroy'
import TESTIMONIALS from '../components/Testmonial'
import Action from '../components/action';
import Footer from '../components/footer';
import Faq from '../components/Faq';

function Dashboard() {
  return (
    <>
    <Navbar1/>
      <Navbar2/>
      <Banner/>
      <Search/>
      <About/>
      <Recentlyadd/>
      <SuccessStry/>
      <Action/>
      < TESTIMONIALS/>
      
      <Faq/>
      <Footer/> 
  </>
  );
}

export default Dashboard;
