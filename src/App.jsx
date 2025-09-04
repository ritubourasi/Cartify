import React from 'react';
import Navbar from './components/Navbar.jsx';
import Main from './components/Main.jsx';
import Cart from './components/Cart.jsx';
import { CartProvider, useCart } from './components/CartContext.jsx';

function AppContent() {
  const { showCart } = useCart();
  return (
    <div>
      <Navbar />
      {showCart ? <Cart /> : <Main />}
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
