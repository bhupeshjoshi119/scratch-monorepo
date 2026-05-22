import express from 'express';
const app = express();
const PORT = 3000;
// Middleware to parse JSON (ES7 feature often used)
app.use(express.json());
// Basic GET route
app.get('/', (req, res) => {
    res.send('Hello from your ES6 Express server!');
});
// Starting the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map