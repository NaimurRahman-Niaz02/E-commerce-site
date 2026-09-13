import { createContext } from 'react';
import './assets/style/common.css';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';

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
import TempPage from './components/UserEnd/TempPage/TempPage';
import ProductDetails from './components/UserEnd/ProductDetails/ProductDetails';

// import SignUp from './components/UserEnd/Authentication/SignUp/SignUp';
// import SignIn from './components/UserEnd/Authentication/SignIn/SignIn';
// import ForgetPassword from './components/UserEnd/Authentication/ForgetPassword/ForgetPassword';
// import ResetPassword from './components/UserEnd/Authentication/ResetPassword/ResetPassword';
import AuthProvider from './components/UserEnd/Authentication/Core/AuthProvider';

import CheckOutDelivery from './components/UserEnd/ProductPurchase/CheckOutDelivery/CheckOutDelivery';
import CheckOutReview from './components/UserEnd/ProductPurchase/CheckOutReview/CheckOutReview';
import CheckOutPayment from './components/UserEnd/ProductPurchase/CheckOutPayment/CheckOutPayment';
import OrderConfirmation from './components/UserEnd/ProductPurchase/OrderConfirmation/OrderConfirmation';
import ProtectedRoute from './components/UserEnd/Authentication/Core/ProtectedRoute';
// import VerifyEmail from './components/UserEnd/Authentication/VerifyEmail/VerifyEmail';

import AuthLayout from './components/UserEnd/Authentication/Pages/AuthLayout/AuthLayout';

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

    return (
        <div>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        
                        <Route path='/authentication/*' element={<AuthLayout />} />
                        {/* <Route path='/signin' element={<SignIn />} />
                        <Route path='/create-new-account' element={<SignUp />} />
                        <Route path='/forgot-password' element={<ForgetPassword />} />
                        <Route path='/reset-password' element={<ResetPassword />} />
                        <Route path='/verify-email' element={<VerifyEmail />} /> */}

                        <Route element={<UserLayOut />} >
                            <Route path='/' element={<Home />} />
                            <Route path='/home' element={<Home />} />
                            <Route path='/shop' element={<Shop />} />
                            <Route path='/special' element={<Special />} />
                            <Route path='/buildpc' element={<BuildPC />} />
                            <Route path='/blogs' element={<Blogs />} />
                            <Route path='/events' element={<Events />} />
                            <Route path='/about' element={<About />} />
                            <Route element={<ProtectedRoute />} >
                                <Route path='/temppage' element={<TempPage />} />
                                <Route path='/wishlist' element={<WishList />} />
                                <Route path='/cart' element={<Cart />} />
                                <Route path='/account/*' element={<Account />} />
                                <Route path='/product-details/:productId/:productName' element={<ProductDetails />} />
                                <Route path='/product-delivary' element={<CheckOutDelivery />} />
                                <Route path='/product-Review' element={<CheckOutReview />} />
                                <Route path='/product-payment' element={<CheckOutPayment />} />
                                <Route path='/order-confirmation' element={<OrderConfirmation />} />
                            </Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AuthProvider>

        </div >
    );
}

export default App;