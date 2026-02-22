import { Component } from 'react';
import './About.css';

class About extends Component {
  constructor() {
    super();
    this.state = {
      technologies: ["React", "JavaScript", "CSS3", "HTML5", "Node.js", "Git"]
    }
  }

  render() {
    return (
      <div className="about-section">

        <b className="title">About Me</b>

        <div className="content-wrapper">

          <div className="picture">
            Your Photo
          </div>

          <div className="technologies">
            <div className="e">
              <p>
                Hello! I'm a passionate developer with a love for creating innovative solutions and beautiful
                user experiences. I enjoy working with modern technologies and constantly learning new skills.
              </p>

              <p>
                With a background in computer science and a keen eye for design, I strive to bridge the gap 
                between functionality and aesthetics in every project I work on.
              </p>

              <b>Technologies & Skills</b>

              <div className="f">
                {this.state.technologies.map(tech => (
                  <div className="skills" key={tech}>
                    {tech}
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }
}

export default About;