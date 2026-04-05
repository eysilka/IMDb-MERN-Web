import React, { useState } from "react";
import { useShow } from "../hooks/useShow";
import { FaPlus } from "react-icons/fa";

const AddShow = () => {
    const { addShow } = useShow();
    const [form, setForm] = useState({ id: "", title: "", isAdult: false, year: "" });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addShow({ id: form.id, title: form.title, isAdult: form.isAdult, year: Number(form.year) });
        setForm({ id: "", title: "", isAdult: false, year: "" });
    };

    return (
        <form onSubmit={handleSubmit} className="add-form" style={{ display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input className="input" placeholder="ID" name="id" value={form.id} onChange={handleChange} required />
                <input className="input" placeholder="Title" name="title" value={form.title} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <label style={{ display:'flex', gap: 8, alignItems:'center', color: 'var(--muted)' }}>
                    <input type="checkbox" name="isAdult" checked={form.isAdult} onChange={handleChange} />
                    Is Adult
                </label>
                <input className="input" placeholder="Year of Release" type="number" name="year" value={form.year} onChange={handleChange} required />
                <button className="btn btn-primary" type="submit"><FaPlus style={{ marginRight: 8 }} />Add</button>
            </div>
        </form>
    );
};

export default AddShow;