import './intro.css'

function Intro(){
   return( 
   <div className="intro">
      <div className='myintro'>
         <h3>Hello,</h3> <h2>I'm Varshini</h2>
         <h3>A Web Developer</h3>
         <p>I am passionate about building scalable, high-performance web applications.
             My goal? To create products that don't just work — they flow.
         </p>
         <button className='resume'>Resume</button>
          
      </div>
      <div className="img">
          <img src="/src/assets/profileimg3.png" alt="img" />
      </div>
   </div>
  )
}

export default Intro