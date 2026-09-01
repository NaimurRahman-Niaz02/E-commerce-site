import { useState } from 'react';
import './App.css';
import './responsive.css'
import './components.css'
import AnnouncementBar from './components/Common/AnnouncementBar/AnnouncementBar';
import Navbar from './components/UserEnd/Navbar/Navbar';
import Home from './components/UserEnd/HomePage/Home';
import Footer from './components/UserEnd/Footer/Footer';
import Shop from './components/UserEnd/Shop/Shop';
import Special from './components/UserEnd/Special/Special';
import BuildPC from './components/UserEnd/BuildPC/BuildPC';
import Blogs from './components/UserEnd/Blogs/Blogs';
import Events from './components/UserEnd/Events/Events';
import About from './components/UserEnd/About/About';
import WishList from './components/UserEnd/WishList/WishList';
import Cart from './components/UserEnd/Cart/Cart';
import Account from './components/UserEnd/Account/Account';


function App() {

  const [currentPage, setCurrentPage] = useState('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'shop':
        return <Shop></Shop>; 
      case 'special':
        return <Special></Special>; 
      case 'buildpc':
        return <BuildPC></BuildPC>; 
      case 'blogs':
        return <Blogs></Blogs>; 
      case 'events':
        return <Events></Events>; 
      case 'about':
        return <About></About>; 
      case 'wishlist':
        return <WishList></WishList>
      case 'cart':
        return <Cart></Cart>; 
      case 'account':
        return <Account></Account>; 
      default:
        return <Home />;
    }
  };

  return (
    <div>
      <AnnouncementBar />
      <Navbar setCurrentPage={setCurrentPage} />
      
      {renderContent()}
      
      <Footer />
    </div>
  );
}

export default App;