const Persons = (props) => <div><p>{props.name} - {props.number}<button onClick={props.removeName}>Delete</button></p></div>

export default Persons;