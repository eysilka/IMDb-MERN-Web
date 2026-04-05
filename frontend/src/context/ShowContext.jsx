import React, { createContext, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";
//import toastify from "react-toastify";

export const ShowContext = createContext();

export const ShowProvider = ({ children }) => {
  const [shows, setShows] = useState([]);

    const fetchShows = async () => {    
        try {
            const response = await axiosInstance.get('/api/shows');
            setShows(response.data);
        }
        catch (err) {
            console.error(err);
            toast.error('Failed to fetch shows. Please try again.');
        }
    };

    const addShow = async (showData) => {
        try {
            const response = await axiosInstance.post('/api/shows', showData);
            setShows(prevShows => [...prevShows, response.data]);
        } catch (err) {
            console.error(err);
            toast.error('Failed to add show. Please try again.');
        }
    };

    const removeShow = async (showId) => {
        try {
            await axiosInstance.delete(`/api/shows/${showId}`);
            setShows(prevShows => prevShows.filter(show => show.id !== showId));
        } catch (err) {
            console.error(err);
            toast.error('Failed to delete show. Please try again.');
        }
    };

    const updateShowTitle = async (showId, newTitle) => {
        try {
            await axiosInstance.put('/api/shows/update-title', { showId, value: newTitle });
            setShows(prevShows => prevShows.map(show => show.id === showId ? { ...show, title: newTitle } : show));
        } catch (err) {
            console.error(err);
            toast.error('Failed to update show title. Please try again.');
        }
    };  

    return (
        <ShowContext.Provider value={{ shows, fetchShows, addShow, removeShow, updateShowTitle }}>
            {children}
        </ShowContext.Provider>
    );
};