import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Home from "./Home";
import Restaurant from "./Resturant";
import { BrowserRouter, Routes, Route } from "react-router";
import RestaurantMenu from "./ResturantMenu";
import SearchFood from "./SearchFood";
import SecondaryHome from "./SecondaryHome";
import { store } from "./Stores";
import { Provider } from "react-redux";
import Checkout from "./Checkout";
// Header section: Let's build it
// line no. 20 pe jo [id] hai usko params bhi bola jata
// Header section: Let's build it


// Header section: Let's build it


function App(){
    
    return(
       <>
       <Provider store={store}>
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route element={<SecondaryHome></SecondaryHome>}>
        <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
        <Route path="/city/delhi/:id" element={<RestaurantMenu></RestaurantMenu>}></Route>
        <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
        </Route>
        <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
       </Routes>
       </BrowserRouter>
       </Provider>
       </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App></App>);




// Proxy server "https://cors-anywhere.herokuapp.com/"; 