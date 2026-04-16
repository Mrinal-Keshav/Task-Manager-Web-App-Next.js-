"use client"
import React, { useEffect, useState } from 'react'

const Page = () => {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [tasks, setTasks] = useState([])
  const [editId, setEditId] = useState(null)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"))
    if (saved) setTasks(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const submitHandler = (e) => {
    e.preventDefault()
    if (!title.trim()) return

    if (editId) {
      const updated = tasks.map(task =>
        task.id === editId ? { ...task, title, desc } : task
      )
      setTasks(updated)
      setEditId(null)
    } else {
      const newTask = {
        id: Date.now(),
        title,
        desc,
        completed: false
      }
      setTasks([...tasks, newTask])
    }

    setTitle("")
    setDesc("")
  }

  const deleteHandler = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id) => {
    const updated = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    setTasks(updated)
  }

  const editHandler = (task) => {
    setEditId(task.id)
    setTitle(task.title)
    setDesc(task.desc)
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed
    if (filter === "pending") return !task.completed
    return true
  })

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      <h1 className='bg-black text-white p-5 text-4xl font-bold text-center rounded-xl shadow'>
        My Todo List
      </h1>

      {/* FORM */}
      <form onSubmit={submitHandler} className="bg-white p-5 rounded-xl shadow-md mt-5 flex flex-wrap gap-4 justify-center">
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='border border-gray-300 rounded px-4 py-2 w-64 focus:ring-2 focus:ring-blue-400'
        />

        <input
          type="text"
          placeholder="Enter Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className='border border-gray-300 rounded px-4 py-2 w-64 focus:ring-2 focus:ring-blue-400'
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded font-semibold">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* FILTER */}
      <div className="flex gap-3 mt-5 justify-center">
        {["all", "completed", "pending"].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded font-semibold capitalize ${
              filter === type
                ? "bg-black text-white"
                : "bg-gray-300"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* TASK LIST */}
      <div className="mt-5">
        {filteredTasks.length === 0 ? (
          <h2 className="text-center text-gray-500">No Task Available</h2>
        ) : (
          <ul>
            {filteredTasks.map(task => (
              <li key={task.id} className="bg-white p-4 rounded-xl shadow flex justify-between items-center mb-4">

                {/* LEFT SIDE */}
                <div className="flex items-center gap-4 w-2/3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                    className="w-5 h-5"
                  />

                  <div className={`${task.completed ? "line-through text-gray-500" : ""}`}>
                    <h5 className="text-xl font-semibold">{task.title}</h5>
                    <p className="text-sm">{task.desc}</p>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex gap-3">
                  <button
                    onClick={() => editHandler(task)}
                    className="bg-blue-500 text-white px-3 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteHandler(task.id)}
                    className="bg-red-500 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>
                </div>

              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  )
}

export default Page