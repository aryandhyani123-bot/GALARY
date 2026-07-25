import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url}>
            <div className=" h-60 w-70 rounded-2xl">
              <img
                className="h-full w-full rounded-2xl object-cover"
                src={props.elem.download_url}
                alt=""
              />
            </div>
            <h1 className="font-bold text-lg">{props.elem.author}</h1>
          </a>
    </div>
  )
}

export default Card