
import Button from "./Button"

function Header(){
    
    return(
        <div className="flex justify-between">
            <h2 className="font-bold" >Varshini</h2>
            <ul className="flex gap-3" >
                <li>Home</li>
                <li>About</li>
                <li>Blog</li>
                <li>Contact</li>
            </ul>
            <div className="flex gap-3" >
                <Button  content="login"/>
                <Button content="Signup"/>
            </div>
            <div>

            </div>
        </div>
    )
}

export default Header