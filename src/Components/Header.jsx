import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';



function Header() {
  const intro='A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews.'
  return (
    <div>
       <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <img width={'35px'} src="data:image/png;base64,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" alt="" />
        
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1,fontWeight:'bold' }}>
            <Link to={'/'} style={{textDecoration:"none",color:'white'}}>
            Resume-Builder
            </Link>
          </Typography>
       <Tooltip title={intro}>   <Button color="inherit">About</Button> </Tooltip>
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Header
