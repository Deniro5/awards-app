import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material'
import { Link } from 'react-router-dom'

export function Header() {
  return (
    <AppBar position="static" color='primary'>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Awards App
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button color="inherit" component={Link} to="/">Home</Button>
           <Button color="inherit" component={Link} to="/add">New Award Group</Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}
