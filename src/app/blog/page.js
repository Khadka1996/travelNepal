import Footer from "../components/Footer";
import NavBar from "../components/Header";
import BlogPage from "./blogpage";

export const metadata = {
  title: 'Manish Khadka | Blogs',
  description: 'Explore my latest articles and news',
};
const Page = () => {
  return (
    <main>
      
     
        <NavBar/>
        <BlogPage />
        <Footer/>
      
    </main>
  );
};

export default Page;
