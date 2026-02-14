import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, removeUser, getUser } from '../utils/auth';
import './Navbar.css';

const Navbar = ({ cartCount }) => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    removeUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          TrustCart
        </Link>
        <div className="navbar-links">
          {isAuthenticated() ? (
            <>
              <span className="navbar-user">Hello, {user?.name}</span>
              <Link to="/cart" className="navbar-link cart-link">
                Cart
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              <button onClick={handleLogout} className="navbar-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="navbar-link">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;