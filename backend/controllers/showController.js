const Show = require('../models/Show')

exports.getShows = async (req, res, next) => {
    try {
        const shows = await Show.findAll();
        if (!shows) {
            res.status(404).json({ errors: [{ msg: 'Show doesn\'t exist'}] })
        }
        res.status(200).json(shows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error!' });
    }
};

exports.addShow = async (req, res) => {
    const id = await req.body.id;
    const title = await req.body.title;
    const is_adult = await req.body.isAdult;
    const year = await req.body.year;

    try {
        let show = await Show.findOne({ id });
        
        if (show.id == id) {
            res.status(400).json({ errors: [{ msg: 'Show already exists'}] });
        }

        show = new Show({
            id, 
            title,
            is_adult, 
            year,
        });

        await show.save();

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.updateTitle = async (req, res) => {
  const { value, showId } = req.body;
    if (!value || !showId) {
        return res.status(400).json({ message: 'Title and show ID are required' });
    }
    if (typeof value !== 'string' || value.trim() === '') { 
        return res.status(400).json({ message: 'Invalid name value' });
    }
    
    const show = await Show.findOne({ where: {id: showId} });
    if (!show) {
        return res.status(404).json({ message: 'Show not found' });
    }
    // Assuming you have a Show model with a method to update the title
    if (show.title === value) {
        return res.status(400).json({ message: 'Title is already set to this value' });
    }
    // Update the title
    try {
        await show.update({ title: value });
    } catch (error) {
        return res.status(500).json({ message: 'Error updating title' });
    }
    // Return success response
    res.json({ success: true, message: 'Title updated successfully' });
};

exports.deleteShow = async (req, res) => {
  const showId = req.params.id;

  if (!showId) {
    return res.status(400).json({ message: 'Show ID is required' });
  }

  try {
    const deletedCount = await Show.destroy({
      where: { id: showId }
    });

    if (deletedCount === 0) {
      return res.status(404).json({ message: 'Show not found' });
    }

    // Return success response
    return res.status(200).json({ message: 'Show deleted successfully' });

  } catch (error) {
    console.error(error); // helpful for debugging
    return res.status(500).json({ message: 'Server error' });
  }
};
