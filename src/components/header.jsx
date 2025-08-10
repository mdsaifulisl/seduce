import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import HeaderCart from "./headerCart";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const { cart } = useContext(CartContext);
  const { isLoggedIn, logout } = useContext(AuthContext);

  const [nav, setNav] = useState(false);
  const [topNav, setTopNav] = useState(false);
  const [_cardOpen, _setCardOpen] = useState(false);

  const location = useLocation();
  const currentPath = location.pathname;

  const navigate = useNavigate();

  const handleCheckout = () => {
    _setCardOpen(false);
    setNav(false);

    if (cart.length === 0) {
      navigate("/");
    } else {
      navigate("/checkout");
    }
  };

  const toggleNav = () => {
    setNav(!nav);
    _setCardOpen(false);
  };
  const _toggleCard = () => {
    _setCardOpen(!_cardOpen);
    setNav(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setNav(false);
        setTopNav(true);
      } else {
        setTopNav(false);
      }
    };

    // ✅ Add event listener
    window.addEventListener("scroll", handleScroll);

    // ✅ Clean up the event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header>
        {/* header top */}
        <div className={`header-top py-2 ${topNav ? "active" : ""}`}>
          <div className="header-top-item container">
            <div className="top-icon d-flex align-items-center gap-4">
              <div className="phone d-flex align-items-center gap-2">
                <i className="fa fa-phone" aria-hidden="true"></i>
                <p>Call Us: 0123456789</p>
              </div>
              <div className="email d-flex align-items-center gap-2 ">
                <i className="fa fa-envelope" aria-hidden="true"></i>
                <p>Email: info@example.com</p>
              </div>
            </div>
            <div className="header-social d-flex align-items-center gap-2">
              <a href="#" className="facebook">
                <i className="fa-brands fa-facebook"></i>
              </a>
              <a href="#" className="twitter">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="google">
                <i className="fa-brands fa-google"></i>
              </a>
            </div>
          </div>
        </div>
        {/* header top end */}
        {/* main header */}
        <div className="main-header py-4">
          <div className="container">
            <div className="main-header-item d-flex justify-content-between gap-4 align-items-center">
              <div className="logo">
                <Link to="/">
                  <h3 className="secondary margin-bottom">Seduce</h3>
                </Link>
              </div>

              <nav className={`nav ${nav ? "active" : ""}`}>
                <ul className="nav-menu d-flex flex-column flex-md-row gap-4">
                  <li>
                    <Link
                      className={
                        currentPath === "/" ? "primary active" : "primary"
                      }
                      to="/"
                    >
                      HOME
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={
                        currentPath === "/jeans" ? "primary active" : "primary"
                      }
                      to="/jeans"
                    >
                      JEANS
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={
                        currentPath === "/polo" ? "primary active" : "primary"
                      }
                      to="/polo"
                    >
                      POLO SHIRT
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={
                        currentPath === "/tshirts"
                          ? "primary active"
                          : "primary"
                      }
                      to="/tshirts"
                    >
                      T-SHIRTS
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={
                        currentPath === "/panjabi"
                          ? "primary active"
                          : "primary"
                      }
                      to="/panjabi"
                    >
                      PANJABI
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={
                        currentPath === "/watches"
                          ? "primary active"
                          : "primary"
                      }
                      to="/watches"
                    >
                      WATCHES
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={
                        currentPath === "/shoes" ? "primary active" : "primary"
                      }
                      to="/shoes"
                    >
                      SHOES
                    </Link>
                  </li>
                  {isLoggedIn && (
                    <li>
                      <Link
                        className={
                          currentPath === "/add-product"
                            ? "primary active"
                            : "primary"
                        }
                        to="/add-product"
                      >
                        ADD PRODUCT
                      </Link>
                    </li>
                    
                  )}
                  {isLoggedIn && (
                    <li>
                      <Link
                        className={
                          currentPath === "/orders/all"
                            ? "primary active"
                            : "primary"
                        }
                        to="/orders/alls"
                      >
                        ORDERS
                      </Link>
                    </li>
                    
                  )}

                  <div className="nav-login">
                    {isLoggedIn ? (
                      <button className="button" onClick={logout}>
                        Logout
                      </button>
                    ) : (
                      <li>
                        <Link className="primary" to="/login">
                          LOGIN
                        </Link>
                      </li>
                    )}
                  </div>
                </ul>
              </nav>

              <div className="header-btn d-flex align-items-center gap-4">
                <div className="login-register">
                  {isLoggedIn ? (
                    <button className="button" onClick={logout}>
                      Logout
                    </button>
                  ) : (
                    <Link to="/login">
                      <button>LOGIN</button>
                    </Link>
                  )}
                </div>
                <div className="shop-card" onClick={_toggleCard}>
                  <i className="fa-solid fa-cart-plus"></i>
                  {cart.length > 0 && <span>{cart.length}</span>}
                </div>

                <div className="nav-active" onClick={toggleNav}>
                  <i className={`fa-solid ${nav ? "fa-xmark" : "fa-bars"}`}></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* card section */}
        <HeaderCart
          _toggleCard={_toggleCard}
          _cardOpen={_cardOpen}
          handleCheckout={handleCheckout}
        />
        {/* card section end */}
      </header>
    </>
  );
};

export default Header;
