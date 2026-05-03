import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import trashRoutes from './routes/trash.js';

dotenv.config({ path: '.env.local' });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/trash', trashRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Meleys Server running on http://localhost:${PORT}`);
    console.log(`📝 API Documentation:`);
    console.log(`   POST   /api/auth/signup - Create account`);
    console.log(`   POST   /api/auth/login - Login`);
    console.log(`   POST   /api/notes - Create note`);
    console.log(`   GET    /api/notes - Get all notes`);
    console.log(`   GET    /api/notes/:id - Get single note`);
    console.log(`   PUT    /api/notes/:id - Update note`);
    console.log(`   DELETE /api/notes/:id - Soft delete (to trash)`);
    console.log(`   GET    /api/trash - Get trash`);
    console.log(`   POST   /api/trash/:id/restore - Restore from trash`);
    console.log(`   DELETE /api/trash/:id - Permanently delete`);
});

export default app;
