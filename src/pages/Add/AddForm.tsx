import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import type { Award } from '../../types';
import AddAwardCard from './AddAwardCard';

export function AddForm() {

    const [name, setName] = useState('');
    const [deadline, setDeadline] = useState('');
    const [awards, setAwards] = useState<Award[]>([]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log({ name, deadline, awards });
    };
const handleAddAward = () => {
  const newAward: Award = {
    id: Date.now().toString(),
    name: '',
    nominations: [],
  }

  setAwards((prevAwards) => [...prevAwards, newAward])
}

    const handleUpdateAward = (index: number, updatedAward: Award) => {
      const updatedAwards = awards.map((award, i) => (i === index ? updatedAward : award));
      setAwards(updatedAwards);
    }

    const handleDeleteAward = (index: number) => {
      console.log(index)
      setAwards((prev) => prev.filter((_, idx) => idx !== index))
    }

    const moveAwardUp = (index: number) => {
      if (index <= 0) return
      setAwards((prev) => {
        const next = [...prev]
        const tmp = next[index - 1]
        next[index - 1] = next[index]
        next[index] = tmp
        console.log(next);
        return next
      })
    }

    const moveAwardDown = (index: number) => {
      if (index >= awards.length - 1) return
      setAwards((prev) => {
        const next = [...prev]
        const tmp = next[index + 1]
        next[index + 1] = next[index]
        next[index] = tmp
        
        return next
      })
    }


console.log()
    

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ maxWidth: 600, width: '100%', mt: 4 }}
    >
      <Stack spacing={3}>
        <TextField
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <TextField
          label="Date"
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
          InputLabelProps={{
            shrink: true,
          }}
        />
      <Typography variant="h2" fontSize={20}> 
          Awards
        </Typography>
        {awards.map((award, index) => (
          <AddAwardCard
            key={award.id}
            award={award}
            index={index}
            onChange={handleUpdateAward}
            onDelete={handleDeleteAward}
            onMoveUp={moveAwardUp}
            onMoveDown={moveAwardDown}
          />
        ))}
         <Button variant="outlined" onClick={handleAddAward}>
          + Add Award
        </Button> 

      </Stack>
        <Button
          type="submit"
          variant="contained"
          sx={{ mt: 8  }}
          fullWidth
        >
          Submit
        </Button>
    </Box>
  )
}
