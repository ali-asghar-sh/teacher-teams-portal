const express = require('express');
const app = express();
app.use(express.json());

let teams = { "Team A": [], "Team B": [] };

// Endpoint to add a student to a team
app.post('/add-student', (req, res) => {
    const { team, studentName } = req.body;
    if (teams[team]) {
        teams[team].push(studentName);
        return res.status(200).send(`Added ${studentName} to ${team}`);
    }
    res.status(400).send("Team not found");
});

// Endpoint to view teams
app.get('/teams', (req, res) => res.json(teams));

app.listen(3000, () => console.log('Server running on port 3000'));