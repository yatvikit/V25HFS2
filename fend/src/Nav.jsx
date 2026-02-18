import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='nav'>
      <Link to="/">Disp</Link>
      <Link to="/add">Addperson</Link>
      <Link to="/search">Search</Link>
    </div>
  )
}

export default Nav