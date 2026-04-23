import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RigthCard from './RigthCard'


const RigthContent = (props) => {
  return (
    <div id='rigth' className='h-full w-2/3 gap-10 p-6 flex overflow-x-auto rounded-4xl'>
      {props.users.map((elm,inx) => {
        return <RigthCard img = {elm.img} tag = {elm.tag} key={inx} id = {inx} color = {elm.color} />
      })}
      
    </div>
  )
}

export default RigthContent