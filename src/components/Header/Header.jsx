import React from 'react';
// To enable search functionality, please ensure you have installed the necessary package by running:
// npm install @react-google-maps/api
// Then, uncomment the following line:
// import { Autocomplete } from '@react-google-maps/api';
import { AppBar, Toolbar, Typography, InputBase, Box, alpha } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

// This component now expects two new props: onLoad and onPlaceChanged
const Header = ({ onLoad, onPlaceChanged }) => {
  // Styles are defined as simple JavaScript objects right here
  const searchStyles = (theme) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(3),
      width: 'auto',
    },
  });

  const searchIconWrapperStyles = (theme) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });

  const inputBaseStyles = (theme) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch',
      },
    },
  });

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography
          variant="h5"
          component="div"
          sx={(theme) => ({
            display: 'none',
            [theme.breakpoints.up('sm')]: {
              display: 'block',
            },
          })}
        >
          Travel Advisor
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="h6"
            component="div"
            sx={(theme) => ({
                display: 'none',
                [theme.breakpoints.up('sm')]: {
                  display: 'block',
                },
            })}
          >
            Explore new places
          </Typography>
          {/* To enable search, please run `npm install @react-google-maps/api` and uncomment the <Autocomplete> lines */}
          {/* <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}> */}
            <Box sx={searchStyles}>
              <Box sx={searchIconWrapperStyles}>
                <SearchIcon />
              </Box>
              <InputBase
                placeholder="Search…"
                sx={inputBaseStyles}
              />
            </Box>
          {/* </Autocomplete> */}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

