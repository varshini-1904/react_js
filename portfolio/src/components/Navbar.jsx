
import './navbar.css'
import {Link} from 'react-scroll'
function Navbar(){
    return(
        <div className='navbar'>
            <h2>PORTFOLIO</h2>
            <div className="menu">
                <Link className="menulist">Home</Link>
                <Link className="menulist">About</Link>
                <Link className="menulist">Projects</Link>
                <Link className="menulist">Portfolio</Link>
                <Link className="menulist">Contacts</Link>
            </div>
        </div>
    )
}

export default Navbar