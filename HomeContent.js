import React from 'react'

function HomeContent(props) {
  return (
    <div className="content1">
        <h1>Welcome To NexGen</h1>
        <h5>This is the {props.content_data} of the website </h5>
        <h5>{props.addcontent}</h5>
    </div>
  )
}

export default HomeContent