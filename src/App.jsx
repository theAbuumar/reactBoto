import { Button, ButtonBase, TextField } from '@mui/material'
import React from 'react'

const App = () => {
  return (
    <div>
      <button className='bg-linear-to-r from-[pink] to-[red]'>Muhammad the bokser</button>
      <Button variant='contained' sx={{
        backgroundColor:"pink",
        color:'red'
      }}>Hello Musab</Button>

      <TextField variant='outlined' label="Are you bot?"/>
    </div>
  )
}

export default App