import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BE_URL || 'http://localhost:8000';

export const updateUnit = async (unitId, updateData) => {
    try {
        const response = await axios.patch(`${API_BASE_URL}/api/units/${unitId}`, updateData);
        return response.data;
    } catch (error) {
        console.error('Error updating unit:', error);
        throw error;
    }
};