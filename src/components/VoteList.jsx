import { Box } from '@mui/material';
import React from 'react'
import { VoteOptions } from './VoteOptions';

export const VoteList = ({options, Setoptions}) => {
  
  return (
    <Box display="flex" gap={2} flexWrap="wrap" justifyContent="center" mt={2}>
        {options.map(obj=><VoteOptions key={obj.id} {...obj} Setoptions={Setoptions} options={options}/>)}
    </Box> 
  )
}

