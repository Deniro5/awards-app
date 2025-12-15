import React from 'react'
import { AddForm } from './AddForm'
import { Typography, Container} from '@mui/material'

export default function Add() {
  return (
    <Container maxWidth="md" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 4,  }}>
      <Typography variant="h1" fontSize={24}>
        Add New Award Group
      </Typography>
      <AddForm/>
    </Container>
  )
}
