function Project(props){
    return(
        <div className="projectCard">
            <h3>{props.ProjectName}</h3>
            <p>{props.description}</p>
            <div>{props.techStack}</div>
        </div>
    )
}

export default Project