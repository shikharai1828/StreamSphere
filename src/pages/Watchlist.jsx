import React, { useState } from 'react';

const Watchlist = () => {
  const [input, setInput] = useState('');
  const [watchlist, setWatchlist] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'watched', 'unwatched'

  const handleAdd = () => {
    if (input.trim() === '') return;
    const newItem = {
      id: Date.now(),
      title: input,
      watched: false,
      editing: false
    };
    setWatchlist([...watchlist, newItem]);
    setInput('');
  };

  const handleDelete = (id) => {
    setWatchlist(watchlist.filter(item => item.id !== id));
  };

  const toggleWatched = (id) => {
    setWatchlist(watchlist.map(item =>
      item.id === id ? { ...item, watched: !item.watched } : item
    ));
  };

  const handleEdit = (id, newTitle) => {
    setWatchlist(watchlist.map(item =>
      item.id === id ? { ...item, title: newTitle, editing: false } : item
    ));
  };

  const setEditing = (id, value) => {
    setWatchlist(watchlist.map(item =>
      item.id === id ? { ...item, editing: value } : item
    ));
  };

  const filteredList = watchlist.filter(item => {
    if (filter === 'watched') return item.watched;
    if (filter === 'unwatched') return !item.watched;
    return true;
  });

  return (
    <div className="container p-4">
      <h2>🎬 My Watchlist</h2>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Add a show/movie..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="form-control d-inline w-50"
        />
        <button className="btn btn-primary ms-2" onClick={handleAdd}>Add</button>
      </div>

      <div className="btn-group mb-3">
        <button className="btn btn-outline-secondary" onClick={() => setFilter('all')}>All</button>
        <button className="btn btn-outline-success" onClick={() => setFilter('watched')}>Watched</button>
        <button className="btn btn-outline-warning" onClick={() => setFilter('unwatched')}>Unwatched</button>
      </div>

      <ul className="list-group">
        {filteredList.map(item => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            {item.editing ? (
              <input
                type="text"
                defaultValue={item.title}
                onBlur={(e) => handleEdit(item.id, e.target.value)}
                autoFocus
              />
            ) : (
              <span
                style={{ textDecoration: item.watched ? 'line-through' : 'none', cursor: 'pointer' }}
                onClick={() => toggleWatched(item.id)}
              >
                {item.title}
              </span>
            )}
            <div>
              <button
    className={`btn btn-sm ${item.watched ? 'btn-success' : 'btn-outline-success'} me-2`}
    onClick={() => toggleWatched(item.id)}
  >
    {item.watched ? '✓ Watched' : 'Mark Watched'}
  </button>
              <button className="btn btn-sm btn-outline-info me-2" onClick={() => setEditing(item.id, true)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Watchlist;
