import React from 'react'
import { Link } from "react-router-dom";

function Heading1() {
  return (
    <div>
        <div className="container8">
          <span className='container9'>
              NexGen
          </span>
              <span className="container10">
                    <span className="container11">
                    <Link to="/signup" className="Link">Sign UP</Link>
                    </span>

                    <span className="container11">
                      <Link to="/Login" className="Link">Login</Link>
                    </span>
                </span>
        </div>
    </div>
  )
}

export default Heading1