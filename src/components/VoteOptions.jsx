import { Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material'
import React from 'react'

export const VoteOptions = ({id, text, imgUrl,Setoptions, votes, options}) => {

const maxVotes = Math.max(...options.map(obj=>obj.votes))
  console.log(maxVotes)

const HandleClick=()=>{
  console.log(id)
  Setoptions(prev=>prev.map(obj=>obj.id==id ? {...obj,votes:obj.votes+1} : obj))
}



  return (

       <Card  sx={{ width: 280, boxShadow: maxVotes==votes ? "0 0 15px red" : "0 0 15px gray" }}>
      <CardMedia
        sx={{height: 140}}
        image={imgUrl}
        title={text}

      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {text}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        </Typography>
      </CardContent>
      <CardActions>
        <Button onClick={HandleClick} size="small">Szavazok</Button>
      </CardActions>
    </Card>
   
  )
}


