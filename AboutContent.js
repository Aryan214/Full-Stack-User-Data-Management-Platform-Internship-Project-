import React from 'react'
import '../App.css';
import { LoremIpsum} from 'react-lorem-ipsum';

function AboutContent() {
  return (
    <div className="content2">
        <h1>This is who we Are</h1>
        <h5><LoremIpsum p={5}/></h5>
    </div>
  )
}

export default AboutContent

