import React from 'react'
import './About.css'

import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'
export const About = () => {
    return (
        <div id='about' className='about'>
            <div className='about-title'>
                <h1>About me</h1>
                <img src={theme_pattern} alt='' />
            </div>
            <div className='about-section'>
                <div className='about-left'>
                    <img src={profile_img} alt='' />
                </div>
                <div className='about-rigt'>
                    <div className='about-para'>
                        <p>I am an experienced front end developer with focus on building Web Applications using React js</p>
                        <p>I am an experienced front end developer</p>
                    </div>
                    <div className='about-skills'>

                        <div className='about-skill'><p>HTML& CSS</p><hr style={{ width: "50%" }}></hr> </div>
                        <div className='about-skill'><p>JavaScript</p><hr style={{ width: "50%" }}></hr> </div>
                        <div className='about-skill'><p>React JS</p><hr style={{ width: "50%" }}></hr> </div>
                        <div className='about-skill'><p>Node JS </p><hr style={{ width: "50%" }}></hr> </div>
                    </div>
                </div>
                </div>
            <div className='about-achievements'>
                <div className='about-achievement'>
                    <h1>10+</h1>
                    <p>Years of experience</p>
                </div>
                <hr/>
                <div className='about-achievement'>
                    <h1>90+</h1>
                    <p>Projects Completed</p>
                </div>
                <hr />
                <div className='about-achievement'>
                    <h1>15+</h1>
                    <p>Happy Clients</p>
                </div>
                <hr />
            </div>
        </div>
    )
}

export default About
