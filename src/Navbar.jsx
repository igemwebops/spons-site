import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleMenuToggle = () => {
    setMenuOpen(!menuOpen)
  }

  const menuData = [
    {
      label: "HOME",
      link: "/",
      hoverTitle: "Welcome to iGEM IIT Madras",
      description: "Learn about our mission, goals, and what makes our team passionate about synthetic biology.",
      images:["igem.jpg","l1.png","igem.jpg","igem.jpg"]
    },
    {
      label: "PROJECTS",
      link: "/projects",
      hoverTitle: "Explore Our Synthetic Biology Project",
      description: "Dive into our engineered solution, design principles, experimental progress, and innovations.",
      images:["igem.jpg","igem.jpg","igem.jpg","igem.jpg"]
    },
    {
      label: "HUMAN PRACTICES",
      link: "/human-practices",
      hoverTitle: "Ethics, Outreach & Integration",
      description: "Explore how we considered social, ethical, and community feedback in our project decisions.",
      images:["igem.jpg","igem.jpg","igem.jpg","igem.jpg"]
    },
    {
      label: "TEAM",
      link: "/team",
      hoverTitle: "Meet the Minds Behind the Work",
      description: "Get to know the team members, their roles, and what they bring to the iGEM journey.",
      images:["igem.jpg","igem.jpg","igem.jpg","igem.jpg"]
    },
    {
      label: "GALLERY",
      link: "/gallery",
      hoverTitle: "Photos, Videos & Behind the Scenes",
      description: "Browse highlights from our events, experiments, and day-to-day team activities.",
      images:["igem.jpg","igem.jpg","igem.jpg","igem.jpg"]
    },
    {
      label: "SPONSORS",
      link: "/sponsors",
      hoverTitle: "Partners Who Support Our Journey",
      description: "We’re grateful for our sponsors. Learn more about our industry and academic supporters.",
      images:["igem.jpg","igem.jpg","igem.jpg","igem.jpg"]
    },
  ]

  return (
    <>
      <button
        className={`menu-toggle${menuOpen ? " open" : " close"}`}
        onClick={handleMenuToggle}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`radial-menu${menuOpen ? " open" : ""}`} id="radialMenu">
        <div className="logo">iGEM IIT Madras</div>
        {menuData.map((menu) => (
          <div className="menu-item" key={menu.label}>
            <a href={menu.link}>{menu.label}</a>
            <div className="hover-box">
              <div className="hover-title">{menu.hoverTitle}</div>
              <div className="hover-description">{menu.description}</div>
              <div className="hover-grid">
                {menu.images.map((i)=>(
                    <div><img src={i} className='hover-grid-img'/></div>))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Navbar
