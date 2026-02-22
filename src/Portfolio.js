import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "Project Image",
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
        },
        {
          project_image: "Project Image2",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
        },
      ]
    };
  }

  render() {
    return (
      <div className="portfolio-section">
        <div>

        <b className="port">My Portfolio</b>
        </div>
        <div className="projects-wrapper">
          
          {this.state.projects.map(proj => (
            <div className="proj_container" key={proj.title}>

              <div className="proj_image">
                {proj.project_image}
                            </div>

                <div className="proj_title">
                  <b>{proj.title}</b>

                                  </div>
                  <div className='proj_description'> 
                    {proj.description}
                  </div>
                  <div className='proj_techs'>
                    {proj.technologies.map(tech=> (
                      <div className="techs" key={tech}> {tech}
                      </div>
                    ))}

            </div>


                   <button className="live">Live Demo</button>
                  <button className="view">View Code</button> 
              </div>

          ))}
        </div>

      </div>
    );
  }
}

export default Portfolio;