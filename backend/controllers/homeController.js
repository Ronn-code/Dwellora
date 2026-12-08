const pool = require('../config/db');

//get all available homes

const getAvailableHomes = async (requestAnimationFrame, res) =>{
    try{
        const result = await pool.query(
            "SELECT * FROM homes WHERE status = 'available' ORDER BY created_at DESC"
        );
        res.status(200).json({
            success: true,
            count: result.rows.length,
            homes: result.rows
        });
    } catch (error) {
        console.error('Error fetching homes:', error.message);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve homes'
        });
    }
};

module.exports = {
    getAvailableHomes
};