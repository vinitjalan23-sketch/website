// Vercel serverless entry: same Express app, connected once per instance.
const cloudinary = require('cloudinary');
const app = require('../backend/app');
const connectDatabase = require('../backend/config/database');

connectDatabase();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = app;
