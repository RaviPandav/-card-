import React from 'react'
import LefcContent from './LeftContent'
import RigthContent from './RigthContent'

const Page1Content = (props) => {
  return (
    <div className='pb-16  pt-6 flex items-center gap-10 px-18 h-[90vh] '>
      <LefcContent />
      <RigthContent users = {props.users} />

    </div>
  )
}

export default Page1Content