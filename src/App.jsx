
import { data } from "./data"
import './App.css'
import { Container, Typography } from "@mui/material"
import{ VoteList } from "./components/VoteList"
import{ VoteOptions } from "./components/VoteOptions"
import{ VoteResults } from "./components/VoteResults"
import { useState } from "react"


function App() {
  const [options, Setoptions]=useState(data)
  

  

  return (
   <Container maxWidth="md" sx={{boxShadow:"0 0 15px gray", borderRadius:"5px"}}>

    <Typography variant="h4" align="center" sx={{padding:"1rem"}}>
          Hová menjünk kirándulni?
    </Typography>
    <VoteList options={options} Setoptions={Setoptions}/>

    <VoteResults options={options}/>
  </Container>
  )
}

export default App
