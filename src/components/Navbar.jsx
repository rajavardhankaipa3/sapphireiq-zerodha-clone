import "../styles/Navbar.css";
import logo from "../assets/logo.svg";

function Navbar() {
    return (
        <header className="navbar">
            <nav className="container navbar-container"
                 aria-label="Main navigation">

                <a href="#home" className="navbar-logo">
                    <img src={logo} alt="Zerodha" />
                </a>

                <ul className="navbar-links">
                    <li><a href="#signup">Signup</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li><a href="#support">Support</a></li>
                </ul>

                <button
                    type="button"
                    className="menu-button"
                    aria-label="Open navigation menu"
                    disabled
                >
                    ☰
                </button>

            </nav>
        </header>
    );
}

export default Navbar;