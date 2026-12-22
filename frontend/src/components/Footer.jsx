import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">

            <h2>ShopNest<span>.</span></h2>

            <p>Discover more. Shop smarter.</p>

            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>

            <p>© 2026 ShopNest. All rights reserved.</p>

        </footer>
    );
}

export default Footer;