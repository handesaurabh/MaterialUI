import React from 'react'
import { AppBar, Box, Toolbar, Typography } from '@mui/material';

const Header = () => {
    return (
        <Box>
            <AppBar style={{ position: 'fixed', top: 0, left: 0, width: '100%' }}>
                <Toolbar variant='dense'>
                    <Typography>
                        AccioJob
                    </Typography>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header
