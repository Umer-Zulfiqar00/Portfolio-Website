import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'

const Hero = () => {
  return (
    <div id='hero' className='hero'>
        <img src={profile_img} alt=''/>
        <h1><span>I'm Umer Zulfiqar ,</span> Front End Developer </h1>
        <p>I am a Front End Developer from Lahore with 6 months of Experience</p>
        <div className='hero-action'>
            <div className='hero-connect'>Connect with me </div>
            <div className='hero-resume'>My resume</div>
        </div>
    </div>
  )
}

export default Hero