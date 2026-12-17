import React from 'react'

const MenuPhone = ({ scrollToAbout, scrollToProjects, scrollToContact }) => {
  return (
    <div className='header-phone'>
        <div className='menu-phone'>
            <button onClick={scrollToAbout}>About</button>
            <button onClick={scrollToProjects}>Projects</button>
            <button onClick={scrollToContact}>Contact</button>
            <a className='resume-link' href={`${process.env.PUBLIC_URL}/assets/documents/Puja_Shah_Resume.pdf`} target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
    </div>
  )
}

export default MenuPhone