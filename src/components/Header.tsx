import { FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";

export default function Header() {
  return (
    <div className="header-wrapper">

        <div className="logo">
            <h1>Beamer</h1>
        </div>

        <div className="links">
            <a>Home</a>
            <a>Shop</a>
            <a>Featuring</a>
            <a>About</a>
            <a>Contacts</a>
            <a>FAQs</a>
            <a>News Letter</a>
        </div>

        <div className="icons">
            <FaTiktok/>
            <FaXTwitter/>
            <FaInstagram/>
            

        </div>
   
    </div>
  )
}
