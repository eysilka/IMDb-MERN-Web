const Sequelize = require('sequelize');

// Creating new Object of Sequelize 
const sequelize = new Sequelize(
  'IMDb', // Database name
	'eyobece', // Database username
	'1234', // Database password
  { 
    // Explicitly specifying
    // mysql database
    dialect: 'mysql',
    // By default host is 'localhost'
    host: 'localhost'
  }
);

// Exporting the sequelize object. 
// We can use it in another file 
// for creating models 
module.exports = sequelize;