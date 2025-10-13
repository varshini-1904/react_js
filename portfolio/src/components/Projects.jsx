import Project from "./Projectcard"
import './project.css'

function Projects(){
    return(
        <div className="projects">
            <h2>Featured Projects</h2>

            <div className="projectList">
                <Project ProjectName='Tech-Shop' description='A responsive online tech store landing page designed with clean layouts and structured sections for products, categories, and offers. Built to highlight usability and visual balance across all screen sizes.' />
                <Project ProjectName='Meal Finder' description='Interactive meal search app with dynamic recipe results and responsive design for a smooth user experience.' />
                <Project ProjectName='Portfolio' description='A responsive personal portfolio built with React to present projects and skills in a clean, organized layout.' />
            </div>
            
        </div>
    )
}

export default Projects