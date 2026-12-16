const express = require('express');
const morgan = require('morgan');
const app = express();
const currentTime = new Date();

app.use(express.json());
morgan.token('body', function (req, res) { return JSON.stringify(req.body) })
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'));
app.use(express.static('dist'));

let phonebookEntries = [
    {
        "id": "1",
        "name": "Arto Hellas",
        "number": "040-123456"
    },
    {
        "id": "2",
        "name": "Ada Lovelace",
        "number": "39-44-5323523"
    },
    {
        "id": "3",
        "name": "Dan Abramov",
        "number": "12-43-234345"
    },
    {
        "id": "4",
        "name": "Mary Poppendieck",
        "number": "39-23-6423122"
    }
]

app.get('/api/persons', (request, response) => {
    response.json(phonebookEntries);
});

app.get('/info', (request, response) => {
    response.send(`<p>Phonebook has info for ${phonebookEntries.length} people</p><p>${currentTime}</p>`)
});

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id;
    const phonebookEntry = phonebookEntries.find(entry => entry.id === id);
    if (phonebookEntry) {
        response.json(phonebookEntry);
    } else {
        response.status(404).end();
    }
});

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id;
    phonebookEntries = phonebookEntries.filter(entry => entry.id !== id);

    response.status(204).end();
});

app.post('/api/persons', (request, response) => {
    const newId = Math.floor(Math.random() * (1000000 - 10) + 10);
    const entry = request.body;
    entry.id = String(newId);

    if (!entry.name || !entry.number) {
        return response.status(400).json({
            error: 'name or number are missing'
        });
    };

    if (phonebookEntries.every(n => n.name !== entry.name)) {
        phonebookEntries = phonebookEntries.concat(entry);
        response.json(entry);
    } else {
        return response.status(400).json({
            error: 'name must be unique'
        });
    };

});

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})