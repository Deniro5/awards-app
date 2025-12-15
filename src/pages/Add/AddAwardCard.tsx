import React, { useEffect, useState } from 'react'
import {
	Card,
	CardContent,
	Typography,
	TextField,
	Button,
	Stack,
	IconButton,
    Box,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import type { Award } from '../../types'


type Props = {
	award: Award
	index: number
	onChange: (index: number, updatedAward: Award) => void
    onDelete: (index: number) => void
    onMoveUp: (index: number) => void
    onMoveDown: (index: number) => void
}

export default function AddAwardCard({ award, index, onChange, onDelete, onMoveUp, onMoveDown }: Props) {
	const [name, setName] = useState(award.name);
	const [nominations, setNominations] = useState<string[]>(
		award?.nominations ?? [],
	)

	useEffect(() => {
        if (onChange) {;
			onChange(index, {id: award.id, name, nominations })
        }
	}, [name, nominations])

	function updateNomination(i: number, value: string) {
		setNominations((prev) => {
			const next = [...prev]
			next[i] = value
			return next
		})
	}

	function addNomination() {
		setNominations((prev) => [...prev, ''])
	}

	function removeNomination(i: number) {
		setNominations((prev) => prev.filter((_, idx) => idx !== i))
	}

	return (
		<Card sx={{ mb: 2, border: '1px solid #ccc', boxShadow: 'none' }}>
			<CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
	            <Typography component="h3" variant="h6" gutterBottom>
					Award #{index + 1} {name ? `(${name})` : ''}
				</Typography>
                <Box>
                                  	<IconButton size="small" onClick={() => onMoveUp(index)}>
								<ArrowUpwardIcon fontSize="small" />
							</IconButton>
                                 	<IconButton size="small" onClick={() => onMoveDown(index)}>
								<ArrowDownwardIcon fontSize="small" />
                                </IconButton>
                    	<IconButton size="small" onClick={() =>  onDelete(index)}>
								<DeleteIcon fontSize="small" />
							</IconButton>
                   
						
                </Box>
                </Box>
			

				<TextField
					label="Name"
					value={name}
					onChange={(e) => setName(e.target.value)}
					fullWidth
					sx={{ my: 2 }}
                    required
				/>

				<Typography component="h4" variant="subtitle1" sx={{ mb: 1 }}>
					Nominations
				</Typography>

				<Stack spacing={3}>
					{nominations.map((n, i) => (
						<Stack key={i} direction="row" spacing={1} alignItems="center">
							<TextField
								label={`Nomination ${i + 1}`}
								value={n}
								onChange={(e) => updateNomination(i, e.target.value)}
								fullWidth
                                required
							/>
							<IconButton size="small" onClick={() => removeNomination(i)}>
								<DeleteIcon fontSize="small" />
							</IconButton>
						</Stack>
					))}

					<Button variant="contained" onClick={addNomination}>
						+ Add Nomination
					</Button>
				</Stack>
			</CardContent>
		</Card>
	)
}
