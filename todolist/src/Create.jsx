import {useState} from 'react'
import axios from 'axios'

function Create({ setTodos }) { 
    const [task, setTask] = useState("");

    const handleAdd = () => {
        if (!task) return;

        axios.post('http://localhost:3001/add', { task: task })
            .then(result => {
                // Thêm task mới vào danh sách hiện tại mà KHÔNG reload
                setTodos(prev => [...prev, result.data]); 
                setTask(""); // Xóa trắng ô input
            })
            .catch(err => console.log(err));
    }

    return (
        <div className="create_form">
            <input 
                type="text" 
                value={task}
                placeholder='Enter Task' 
                onChange={(e) => setTask(e.target.value)}
            />
            <button type="button" onClick={handleAdd}>Add</button>
        </div>
    )
}

export default Create