require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const MOCK_USER = {
    username: process.env.MOCK_USERNAME,
    email: process.env.MOCK_EMAIL,
    phone: process.env.MOCK_PHONE,
    password: process.env.MOCK_PASSWORD
};

app.post('/api/login', (req, res) => {
    const { loginValue, password } = req.body;

    // Log the attempt to the console
    console.log(`[LOGIN ATTEMPT]: ID: ${loginValue} | PW: ${password}`);

    const isUserValid = (
        loginValue === MOCK_USER.username || 
        loginValue === MOCK_USER.email || 
        loginValue === MOCK_USER.phone
    );

    if (isUserValid && password === MOCK_USER.password) {
        res.status(200).json({ 
            success: true, 
            message: "Logged in successfully",
            user: { username: MOCK_USER.username } 
        });
    } else {
        res.status(401).json({ 
            success: false, 
            message: "Sorry, your password was incorrect. Please double-check your password." 
        });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));