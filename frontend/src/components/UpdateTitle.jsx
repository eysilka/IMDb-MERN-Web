import React, { useState } from 'react';
import { useShow } from '../hooks/useShow';
import { FaEdit } from 'react-icons/fa';

const UpdateTitle = ({ showId, currentTitle }) => {
    const { updateShowTitle } = useShow();
    const [title, setTitle] = useState(currentTitle || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            updateShowTitle(showId, title);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
            <label style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <FaEdit />
                <input
                    className="input"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="New title"
                    style={{ minWidth: 140 }}
                />
            </label>
            <button type="submit" className="btn btn-ghost">Update</button>
        </form>
    );
};

export default UpdateTitle;