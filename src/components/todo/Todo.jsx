import react, { useEffect, useState } from 'react'
import './Todo.css'

const Todo = () => {

    const [input, setInput] = useState('')
    const [datas, setDatas] = useState([])
    const [edit, setEdit] = useState('')
    const [editId, setEditId] = useState(null)


    const handleCheckbox = (id) => {
        // console.log('completed false==',datas);
        setDatas(currentData => currentData.map(data => data.id === id ? { ...data, completed: !data.completed } : data))
        // console.log('completed true==',datas);

    }

    const handleListUpdate = () => {
        setDatas(currentData => currentData.map(data => data.id === editId ? { ...data, name: edit } : data))
        setEdit('')
        setEditId(null)

    }

    const handleEditInput = (event) => {
        // console.log('input', event.target.value);
        setEdit(event.target.value)
    }

    const handleListEdit = (id) => {
        // console.log(id);
        const editList = datas.find(data => data.id === id)
        setEdit(editList.name)
        setEditId(id)
        // console.log(editList.name);
    }



    const handleListDelete = (id) => {
        // console.log('before data',datas);
        setDatas(currentData => currentData.filter(data => data.id !== id))
        // console.log('after data',datas);
    }

    useEffect(() => {
        console.log('datas', datas);
    }, [datas])

    const handleListAdd = () => {
        // console.log('input', input);
        const createTodo = [...datas, { id: Date.now(), name: input, completed: false }]
        setDatas(createTodo)
        // console.log(datas);
        setInput('')
    }

    const handleInput = (event) => {
        // console.log(event.target.value);
        setInput(event.target.value)
    }

    return (
        <>
            <div className="todo-container">
                <div className="todo-add_section">
                    <h1>ToDo-List</h1>
                    <input type="text" name="" id="" value={input} onChange={handleInput} />
                    <button onClick={handleListAdd}>Add</button>
                    <br />
                    {editId !== null &&
                        <>
                            < input type="text" name="" id="" value={edit} onChange={handleEditInput} />
                            <button onClick={handleListUpdate}>Update</button>
                        </>
                    }
                </div>

                <div className="todo-list_section">
                    {datas.length === 0 &&
                        <p>no todo</p>
                    }
                    {datas.map((data) => (
                        <>
                            <input type="checkbox" name="" id="" onChange={() => handleCheckbox(data.id)} />

                            <span style={{ textDecoration: data.completed ? 'line-through' : 'none' }}>{data.name}</span>

                            < button onClick={() => handleListEdit(data.id)}> Edit</button>
                            <button onClick={() => handleListDelete(data.id)}>Delete</button>
                            <br />

                        </>
                    ))}

                </div>

            </div >
        </>
    )
}

export default Todo