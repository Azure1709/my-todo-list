import { useEffect, useState } from 'react'
import './App.css'
import Create from './Create'
import axios from 'axios'
import { BsCircleFill, BsFillTrashFill, BsFillCheckCircleFill } from 'react-icons/bs';

function Home() {
    const [todos, setTodos] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3001/get')
            .then(result => setTodos(result.data))
            .catch(err => console.log(err))
    }, [])

    const handleEdit = (id) => {
        axios.put('http://localhost:3001/update/' + id)
            .then(() => {
                setTodos(prev =>
                    prev.map(todo =>
                        todo._id === id ? { ...todo, done: !todo.done } : todo
                    )
                )
            })
            .catch(err => console.log(err))
    }

    const handleDelete = (id) => {
        axios.delete('http://localhost:3001/delete/' + id)
            .then(() => {
                setTodos(prev => prev.filter(todo => todo._id !== id))
            })
            .catch(err => console.log(err))
    }

    return (
        <div className='home'>
            <h1>CHECK LIST</h1>
            <Create setTodos={setTodos} />
            <br />
            {
                todos.length === 0
                    ? <div><h2>No Record</h2></div>
                    : todos.map(todo => (
                        <div className='task' key={todo._id}>
                            <div className='checkbox' onClick={() => handleEdit(todo._id)}>
                                {todo.done ?
                                    <BsFillCheckCircleFill className='icon' />
                                    : <BsCircleFill className='icon' />}
                                <p className={todo.done ? "line-through" : ""}>{todo.task}</p>
                            </div>
                            <div>
                                <span>
                                    <BsFillTrashFill 
                                        className='icon' 
                                        onClick={() => handleDelete(todo._id)} 
                                    />
                                </span>
                            </div>
                        </div>
                    ))
            }
            <h4>Made by Thien Thanh</h4>
        </div>
    )
}

export default Home