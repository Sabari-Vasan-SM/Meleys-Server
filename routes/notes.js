import express from 'express';
import supabase from '../utils/supabase.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// CREATE NOTE
router.post('/', verifyToken, async (req, res) => {
    try {
        const { title, content } = req.body;
        const userId = req.user.id;

        if (!title || !content) {
            return res.status(400).json({ error: 'Title and content required' });
        }

        const { data, error } = await supabase
            .from('notes')
            .insert([
                {
                    user_id: userId,
                    title,
                    content,
                    is_deleted: false,
                },
            ])
            .select()
            .single();

        if (error) {
            return res.status(400).json({ error: error.message });
        }

        res.status(201).json({ success: true, note: data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET ALL NOTES (excluding deleted)
router.get('/', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;

        const { data, error } = await supabase
            .from('notes')
            .select('*')
            .eq('user_id', userId)
            .eq('is_deleted', false)
            .order('updated_at', { ascending: false });

        if (error) {
            return res.status(400).json({ error: error.message });
        }

        res.json({ success: true, notes: data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET SINGLE NOTE
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const { data, error } = await supabase
            .from('notes')
            .select('*')
            .eq('id', id)
            .eq('user_id', userId)
            .single();

        if (error) {
            return res.status(404).json({ error: 'Note not found' });
        }

        res.json({ success: true, note: data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE NOTE
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const userId = req.user.id;

        const { data, error } = await supabase
            .from('notes')
            .update({
                title,
                content,
                updated_at: new Date().toISOString(),
            })
            .eq('id', id)
            .eq('user_id', userId)
            .select()
            .single();

        if (error) {
            return res.status(400).json({ error: error.message });
        }

        res.json({ success: true, note: data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// SOFT DELETE (move to trash)
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Get note first
        const { data: note } = await supabase
            .from('notes')
            .select('*')
            .eq('id', id)
            .eq('user_id', userId)
            .single();

        if (!note) {
            return res.status(404).json({ error: 'Note not found' });
        }

        // Add to trash
        const { error: trashError } = await supabase.from('trash').insert([
            {
                note_id: id,
                user_id: userId,
                title: note.title,
                content: note.content,
                original_note_id: id,
            },
        ]);

        if (trashError) {
            return res.status(400).json({ error: trashError.message });
        }

        // Mark as deleted
        const { error } = await supabase
            .from('notes')
            .update({ is_deleted: true })
            .eq('id', id);

        if (error) {
            return res.status(400).json({ error: error.message });
        }

        res.json({ success: true, message: 'Note moved to trash' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
