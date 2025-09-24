import { Box, Typography } from '@mui/material';
import React from 'react'

export const VoteResults = ({options}) => {
  
  
  return (
    <Box>
      <Typography variant='h6'>A szavazás erdménye:</Typography>
      {options.map(obj=>
        <Typography key={obj.id}>{obj.text}: <b>{obj.votes}</b></Typography>
      )}
    </Box>
  )
}

