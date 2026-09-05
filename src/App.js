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
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import SignIn from './components/UserEnd/Authenticate/SignIn/SignIn';
import { createContext, useEffect, useState } from 'react';
import TempPage from './components/UserEnd/TempPage/TempPage';
import SignUp from './components/UserEnd/Authenticate/SignUp/SignUp';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './Authentication/firebase.config';
import ProductDetails from './components/UserEnd/ProductDetails/ProductDetails';
import CheckOutDelivery from './components/UserEnd/ProductPurchase/CheckOutDelivery/CheckOutDelivery';
import CheckOutReview from './components/UserEnd/ProductPurchase/CheckOutReview/CheckOutReview';
import CheckOutPayment from './components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment';
import OrderConfirmation from './components/UserEnd/ProductPurchase/OrderConfirmation/OrderConfirmation';

export const AuthContext = createContext();


function App() {
    const UserLayOut = () => {
        return (
            <>
                <AnnouncementBar />
                <Navbar />
                <Outlet />
                <Footer />
            </>
        );
    }
    const [authData, setAuthData] = useState({
        isSignedIn: false,
        email: '',
        name: '',
        imgUrl: ''
    })
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setAuthData({
                    isSignedIn: true,
                    email: user.email,
                    name: user.displayName,
                    imgUrl: user.photoURL
                });
            } else {
                setAuthData({
                    isSignedIn: false,
                    email: '',
                    name: '',
                    imgUrl: ''
                });
            }
        });

        return () => unsubscribe();
    }, []);
    return (
        <div>
            <AuthContext.Provider value={{ authData, setAuthData }}>
                <BrowserRouter>
                    <Routes>
                        <Route path='/signin' element={<SignIn />} />
                        <Route path='/create-new-accout' element={<SignUp />} />
                        <Route element={<UserLayOut />} >
                            <Route path='/' element={<Home />} />
                            <Route path='/home' element={<Home />} />
                            <Route path='/shop' element={<Shop />} />
                            <Route path='/special' element={<Special />} />
                            <Route path='/buildpc' element={<BuildPC />} />
                            <Route path='/blogs' element={<Blogs />} />
                            <Route path='/events' element={<Events />} />
                            <Route path='/about' element={<About />} />
                            <Route path='/wishlist' element={<WishList />} />
                            <Route path='/cart' element={<Cart />} />
                            <Route path='/account/*' element={<Account />} />
                            <Route path='/temppage' element={<TempPage />} />
                            <Route path='/product-details/:productId/:productName' element={<ProductDetails />} />
                            <Route path='/product-delivary' element={<CheckOutDelivery />} />
                            <Route path='/product-Review' element={<CheckOutReview />} />
                            <Route path='/product-payment' element={<CheckOutPayment />} />
                            <Route path='/order-confirmation' element={<OrderConfirmation />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AuthContext.Provider>
        </div >
    );
}

export default App;