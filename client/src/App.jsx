import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Notes from "./pages/Notes";
import Footer from "./components/Footer";


const App = () => {
  return(
    <>
      <Header/>
      <Navbar/>
      <main>
      <Notes/>
      </main>
      <Footer/>
    </>
  );
};


export default App;