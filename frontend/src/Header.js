import React from 'react'

const Header = ({ scrollToAbout, scrollToProjects, scrollToContact }) => {
  return (
    <div className='header'>
        <div className='my-intro'>
            <p>hi, i'm puja 🌻</p>
        </div>
        <div className='menu'>
            <button onClick={scrollToAbout}>About</button>
            <button onClick={scrollToProjects}>Projects</button>
            <button onClick={scrollToContact}>Contact</button>
            <a className='resume-link' href={`${process.env.PUBLIC_URL}/assets/documents/Puja_Shah_Resume.pdf`} target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
    </div>
  )
}

export default Header