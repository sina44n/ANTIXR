import React from 'react'
import {Routes,Route, Outlet} from 'react-router-dom'
import {lazy,Suspense} from 'react'
const Welcome =lazy(()=>import('./Pages/Welcome.jsx'))
const Navbar =lazy(()=>import('./Components/Navbar.jsx')) 
const Footer =lazy(()=>import('./Components/Footer.jsx')) 
const Home = lazy(()=>import('./Pages/Home.jsx'))
const Men =lazy(()=>import('./Pages/Men.jsx'))
const Women =lazy(()=>import('./Pages/Women.jsx'))
const About =lazy(()=>import('./Pages/About.jsx'))
const Contact =lazy(()=>import('./Pages/Contact.jsx'))
const Wishlist =lazy(()=>import('./Pages/Wishlist.jsx'))
const Cart =lazy(()=>import('./Pages/Cart.jsx'))
const UserDetails =lazy(()=>import('./Pages/UserDetails.jsx'))
const AllProducts =lazy(()=>import('./pages/AllProducts.jsx'))



function MainLayout(){
  return(
    <>
      <Navbar/>
      <Outlet/>

      <Footer/>
    </>
  )
}


function App() {





  return (
    <div>


      <Suspense fallback={<h1>Loading...</h1>}>

        <Routes>

            <Route path='/' element={<Welcome/>}/>

            <Route element={<MainLayout/>}>
                <Route path='/home' element={<Home/>}/>
                <Route path='/men' element={<Men/>}/>
                <Route path='/women' element={<Women/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/wishlist' element={<Wishlist/>}/>
                <Route path='/cart' element={<Cart/>}/>
                <Route path='/account' element={<UserDetails/>}/>
                {/* <Route path='/product/:id' element={<ProductDetails/>}/> */}
                {/* <Route path='/login' element={<Login/>}/> */}
                {/* <Route path='/register' element={<Register/>}/> */}
                <Route path='/allProducts' element={<AllProducts/>}/>
            </Route>

        </Routes>

      </Suspense>


    </div>
  )
}

export default App