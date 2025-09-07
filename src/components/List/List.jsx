import React, { useState, useEffect, createRef } from 'react';
import { CircularProgress, Grid, Typography, InputLabel, MenuItem, FormControl, Select } from '@mui/material';

import PlaceDetails from '../PlaceDetails/PlaceDetails';

// This component is now a "controlled component." It receives state and state setters from its parent (App.js).
const List = ({ places, childClicked, isLoading, type, setType, rating, setRating }) => {
  // This state will hold an array of refs, one for each place in the list.
  const [elRefs, setElRefs] = useState([]);

  useEffect(() => {
    // This effect runs whenever the `places` array changes.
    // It creates a new array of refs, one for each place, allowing us to scroll to them later.
    setElRefs((refs) => Array(places?.length).fill().map((_, i) => refs[i] || createRef()));
  }, [places]);

  const containerStyles = {
    padding: '25px',
  };

  const formControlStyles = {
    margin: 1,
    minWidth: 120,
    marginBottom: '30px',
  };

  const listStyles = {
    height: '75vh',
    overflow: 'auto',
  };

  return (
    <div style={containerStyles}>
      <Typography variant="h4">Restaurants, Hotels & Attractions around you</Typography>
      {/* If isLoading is true, show a loading spinner. Otherwise, show the list. */}
      {isLoading ? (
        <div style={{ height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <CircularProgress size="5rem" />
        </div>
      ) : (
        <>
          {/* These are controlled components. Their state is managed by App.js */}
          <FormControl sx={formControlStyles}>
            <InputLabel>Type</InputLabel>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <MenuItem value="restaurants">Restaurants</MenuItem>
              <MenuItem value="hotels">Hotels</MenuItem>
              <MenuItem value="attractions">Attractions</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={formControlStyles}>
            <InputLabel>Rating</InputLabel>
            <Select value={rating} onChange={(e) => setRating(e.target.value)}>
              <MenuItem value={0}>All</MenuItem>
              <MenuItem value={3}>Above 3.0</MenuItem>
              <MenuItem value={4}>Above 4.0</MenuItem>
              <MenuItem value={4.5}>Above 4.5</MenuItem>
            </Select>
          </FormControl>
          <Grid container spacing={3} sx={listStyles}>
            {/* Map over the places to render a detail card for each one */}
            {places?.map((place, i) => (
              // Attach the ref for this specific item to the Grid element.
              <Grid ref={elRefs[i]} item key={i} xs={12}>
                <PlaceDetails
                  place={place}
                  // Check if this card is the one that was clicked on the map.
                  selected={Number(childClicked) === i}
                  // Pass the ref down to the PlaceDetails component so it can scroll itself into view.
                  refProp={elRefs[i]}
                />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </div>
  );
};

export default List;

