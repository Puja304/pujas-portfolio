import React from 'react'

const Title = () => {
  return (
   <div className="hero">
   <div className="title">
      {"Puja's Portfolio".split("").map((char, index) => (
        <span
          key={index}
          className="title-letter"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
    <div className="hero-sub">
      <p className="hero-tagline">Computing Science @ SFU · Robotics · AI/ML · Full-Stack</p>
      <p className="hero-seeking">Open to new grad roles starting April 2027</p>
      <a className="resume-btn" href={`${process.env.PUBLIC_URL}/Puja_Shah_Resume.pdf`} target="_blank" rel="noopener noreferrer">
        View Resume ↗
      </a>
    </div>
    </div>

  )
}

export default Title