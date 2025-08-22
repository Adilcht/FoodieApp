import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import Cart from './Cart';

function MyNavbar() {
  const [showCart, setShowCart] = useState(false);
  const cart = useSelector((state) => state.cart);
  const itemCount = cart.items.reduce((total, item) => total + item.quantity, 0);

  const toggleCart = () => {
    setShowCart(!showCart);
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script&display=swap');

        .custom-navbar {
          background-color: #426d49 !important;
        }

        .nav-text {
          color: #ffffff !important;
          font-family: 'Dancing Script', cursive;
        }
        
        .cart-icon {
          position: relative;
          cursor: pointer;
        }
        
        .cart-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background-color: #ff4444;
          color: white;
          border-radius: 50%;
          padding: 2px 6px;
          font-size: 12px;
        }
        
        .cart-drawer {
          position: fixed;
          top: 56px;
          right: 0;
          width: 300px;
          height: calc(100vh - 56px);
          background: white;
          box-shadow: -2px 0 5px rgba(0,0,0,0.1);
          z-index: 1000;
          overflow-y: auto;
          font-size: 1.3rem;
          margin-left: 20px; /* espace entre les menus */
          text-decoration: none;
        }

        .nav-text:hover {
          color: orange !important;
        }

        .logo-img {
          height: 80px;
        }

        .navbar-toggler {
          border-color: yellow !important;
        }

        .navbar-toggler-icon {
          filter: invert(87%) sepia(83%) saturate(746%) hue-rotate(2deg) brightness(103%) contrast(101%);
        }

        /* Style du panier */
        .cart-icon {
          color: white;
          font-size: 1.6rem;
          margin-left: 40px; /* espace entre "Tous les restaurants" et l'icône panier */
          cursor: pointer;
        }

        .cart-icon:hover {
          color: orange;
          transform: scale(1.1);
          transition: 0.2s;
        }
      `}</style>

      <Navbar expand="lg" className="custom-navbar">
        <Container>
          <Navbar.Brand href="#home">
            <img
              src="/logo_restau.png"
              alt="Logo"
              className="logo-img"
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Link to="/" className="nav-text">Home</Link>
              <Link to="/tous-les-restaus" className="nav-text">Tous les restaurants</Link>
              
              {/* Icône Panier séparée */}
              <FaShoppingCart className="cart-icon" />
            </Nav>
            <div className="cart-icon ms-3" onClick={toggleCart}>
              <FaShoppingCart color="white" size={20} />
              {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {showCart && <Cart />}
    </>
  );
}

export default MyNavbar;
