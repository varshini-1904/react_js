import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faJs, faJava } from '@fortawesome/free-brands-svg-icons';


function Skillcard(props){
    return(
        <div className="skillCard">
            <img src={props.img} alt="" />
            <p className='name'>{props.name}</p>
        </div>
    )
}

export default Skillcard