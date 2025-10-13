import Skillcard from "./Skillcard"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faJs, faJava,faPython,faCss,faGithub,faHtml5,faBootstrap, } from '@fortawesome/free-brands-svg-icons';
import { faDatabase,faCode} from '@fortawesome/free-solid-svg-icons'
import './skills.css'

function Skills(){
    return(
        <div className="skills">
            <h2>SKILLS</h2>
            <div className="skillList">

                <Skillcard name='CSS' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' />
                <Skillcard name='HTML' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' />
                <Skillcard name='React' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' />
                <Skillcard name='JavaScript' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' />
                <Skillcard name='Python' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' />
                <Skillcard name='SQL' img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" />
                <Skillcard name='Django' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' />
                <Skillcard name='Java' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' />
                <Skillcard name='VScode' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' />
                <Skillcard name='Github' img='https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'  />
                <Skillcard name='Bootstrap' img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"  />
                <Skillcard name='Tailwind' img="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" />

            </div>
        </div>
    )
}

export default Skills