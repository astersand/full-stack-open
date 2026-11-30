import { useState, useEffect } from 'react';
import Filter from './components/Filter';
import PersonForm from './components/PersonForm';
import Persons from './components/Persons';
import namesService from './services/names';
import Notification from './components/Notification';
import ErrorNotification from './components/ErrorNotification'

const App = () => {
    const [persons, setPersons] = useState([]);
    const [newName, setNewName] = useState('Add name here...');
    const [newNumber, setNewNumber] = useState('Add number here...');
    const [filteredValue, setFilteredValue] = useState('');
    const [notificationMessage, setNotificationMessage] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    useEffect(() => {
        namesService.getAll()
            .then(allNames => {
                setPersons(allNames);
            })
    }, [persons]);

    const peopleToShow = filteredValue
        ? persons.filter(person => person.name.toLowerCase().includes(filteredValue.toLowerCase()))
        : persons


    const addName = (event) => {
        event.preventDefault();
        const nameObject = {
            name: newName,
            number: newNumber,
        }
        if (persons.every(person => person.name !== nameObject.name)) {
            namesService.create(nameObject)
                .then(newPhonebookEntry => setPersons(persons.concat(newPhonebookEntry)));
                setNotificationMessage(
                        `Added ${nameObject.name}`
                    )
                    setTimeout(() => {
                        setNotificationMessage(null)
                    }, 5000)
        } else {
            updateNumber(nameObject);
        }

        setNewName('Add name here...');
        setNewNumber('Add number here...');
    }

    const updateNumber = nameObject => {
        if (window.confirm(`${nameObject.name} is already added to the phonebook, replace the old number with a new one?`)) {
            const name = persons.find(p => p.name === nameObject.name);
            const updatedNumberObject = { ...name, number: newNumber }

            namesService.update(updatedNumberObject)
                .then(returnedNewNumber => {
                    setPersons(persons.map(person => person.name === nameObject.name ? returnedNewNumber : person));
                    setNotificationMessage(
                        `The name ${nameObject.name} was updated with number ${newNumber}`
                    )
                    setTimeout(() => {
                        setNotificationMessage(null)
                    }, 5000)
                })
                .catch((error) => {
                    setErrorMessage(
                        `Information of ${nameObject.name} has already been removed from server`
                    )
                    setTimeout(() => {
                        setErrorMessage(null);
                    }, 5000)
                });
        }
    }

    const removePhonebookEntry = (name, id) => {
        if (window.confirm(`Delete ${name}?`)) {
            namesService.remove(id);
            setNotificationMessage(
                `The name ${name} was removed from the phonebook`
            );
            setTimeout(() => {
                setNotificationMessage(null)
            }, 5000);
        setPersons(persons.filter(person => person.id !== id));
    }
}

const handleNumberChange = (event) => setNewNumber(event.target.value);

const handleNameChange = (event) => setNewName(event.target.value);

const handleFilteredNames = (event) => setFilteredValue(event.target.value);

return (
    <div>
        <h2>Phonebook</h2>
        <Notification message={notificationMessage} />
        <ErrorNotification message={errorMessage} />
        <Filter onChange={handleFilteredNames} />
        <h2>add a new</h2>
        <PersonForm
            onSubmit={addName}
            handleName={handleNameChange}
            handleNumber={handleNumberChange}
            newNameValue={newName}
            newNumberValue={newNumber}
        />
        <h2>Numbers</h2>
        <ul>
            {peopleToShow.map(person =>
                <Persons key={person.id} name={person.name} number={person.number} removeName={() => removePhonebookEntry(person.name, person.id)} />
            )}
        </ul>
    </div>
)
}

export default App