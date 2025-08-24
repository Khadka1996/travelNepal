// src/app/page.js
import Header from "./components/Header";
import Footer from "./components/Footer";
import Body from "./components/Body";
import SuccessStories from "./components/TestimonialsSection";
import MyWork from "./components/MyWork";
import IndustryPartnerships from "./components/Contactpage";
import WhatsAppButton from './components/WhatsAppButton'; // Import the new component
import Adventures from "./adventures/Adventures";
import Cultural from "./cultural/Cultural";

const Page = () => {
  return (
    <main>
      {/* Fixed NavBar at the top */}
      <div className="fixed top-0 left-0 w-full z-50">
 <Header /> 
       </div>

      {/* Add the WhatsApp button */}
      <WhatsAppButton />

      {/* Add padding-top to the first section to prevent content from being hidden behind the NavBar */}
      <div className="pt-20">
        
       <Body/>
       <Adventures/>
      <Cultural/>
       <SuccessStories/>
       <IndustryPartnerships/>
      <Footer /> 
      </div>
    </main>
  );
};

export default Page;