import React, { useState } from 'react'
import { addTodo, deleteTodo ,editTodo} from './redux/slices/todoSlice';
import { useDispatch, useSelector } from 'react-redux';




function Home() {
     const [text, setText] = useState('');
     const todos = useSelector(state => state.todoReducer);
     const [editId, setEditId] = useState(null);
const [editText, setEditText] = useState('');
     console.log(todos)
  const dispatch = useDispatch();
  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };
 
  return (

    <div style={{backgroundImage:"url(https://img.freepik.com/premium-vector/comic-style-vector-cartoon-todo-list-icon-productivity-apps_1316704-53391.jpg?w=2000)"
    ,height:"100vh",position:"relative",width:"100%",backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"}} className='d-flex justify-content-center'>
    
      <div style={{
        position:"absolute",
        
        backgroundColor: "rgba(255, 255, 255, 0.6)",
        padding: "30px",
      borderRadius: "10px",
      backdropFilter: "blur(10px)",
      width: "600px",
      textAlign:"center",marginTop:"80px"
      }}>
        <h2 className='fs-1 fw-bold'>Todo App</h2>
        <div className='d-flex mt-3'>
        <input value={text} className='form-control'  onChange={(e) => setText(e.target.value)} placeholder="Enter task"/>
      <button className='btn btn-success ms-2' onClick={handleAdd}>Add</button>
      
      </div>
  
      <ul className='list-unstyled mt-5'>
        {todos?.map(tod=>(
         
<li key={tod.id} className='d-flex justify-content-between align-items-center border p-2 mb-2 rounded'>
{editId === tod.id ? (
      <input
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        className='form-control me-2'
      />
    ) : (
      <span className='fw-bold'>{tod.text}</span>
    )}
<div className='d-flex align-items-center'>
<button className='btn btn-danger ' onClick={() => dispatch(deleteTodo(tod.id))}>Delete</button>
{editId === tod.id ? (
        <button className='btn btn-success ms-2' onClick={() => {dispatch(editTodo({ id: tod.id, newText:editText }));
            setEditId(null);
          }}>
          Save
        </button>
      ) : (
        <button
          className='btn btn-warning ms-2'
          onClick={() => {
            setEditId(tod.id);
            setEditText(tod.text);
          }}
        >
          Edit
        </button>
      )}
</div>
</li>
        ))}
      </ul>

      </div>
      </div>
  )    
}    


export default Home