import React from 'react'
import RigthCardContaint from './RigthCardContaint'

const RigthCard = (props) => {
  return (
    <div className='h-full w-80 rounded-4xl overflow-hidden relative shrink-0'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      
      <RigthCardContaint tag = {props.tag} id={props.id} color = {props.color} />

      </div>
  )
}

export default RigthCard