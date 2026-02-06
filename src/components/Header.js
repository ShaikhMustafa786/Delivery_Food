import { Logo_URL} from "../utils/constant"
import { useState } from "react";
const Header = () => {

    const [btnNameReact, setbtnNameReact] = useState("login");
    
    return (
        <div className="header">
        <div className="Logo-container">
            <img className="logo" src={Logo_URL} />
        </div>

        <div className="nav-items">
            <ul>
                <li>Home</li>
                 <li>About Us</li>
                  <li>Contact US</li>
                   <li>Cart</li>
                   <button className="login" onClick={() => {
                   btnNameReact ==="Login" ? 
                   setbtnNameReact ("Logout") 
                   : setbtnNameReact ("Login") ;
                   }}>{btnNameReact}</button>
            </ul>
        </div>
    </div>
    );
};

export default Header;