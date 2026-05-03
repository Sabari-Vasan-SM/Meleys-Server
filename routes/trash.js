import express from 'express';
import supabase from '../utils/supabase.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// GET TRASH
router.get('/', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;

        const { data, error } = await supabase
            .from('trash')
            .select('*')
            .eq('user_id', userId)
            .order('deleted_at', { ascending: false });

        if (error) {
            return res.status(400).json({ error: error.message });
        }

        res.json({ success: true, trash: data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// RESTORE FROM TRASH
router.post('/:id/restore', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Get trash item
        const { data: trashItem } = await supabase
            .from('trash')
            .select('*')
            .eq('id', id)
            .eq('user_id', userId)
            .single();

        if (!trashItem) {
            return res.status(404).json({ error: 'Trash item not found' });
        }

        // Restore note
        const { error: updateError } = await supabase
            .from('notes')
            .update({ is_deleted: false })
            .eq('id', trashItem.original_note_id);

        if (updateError) {
            return res.status(400).json({ error: updateError.message });
        }

        // Remove from trash
        await supabase.from('trash').delete().eq('id', id);

        res.json({ success: true, message: 'Note restored' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PERMANENTLY DELETE FROM TRASH
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const { data: trashItem } = await supabase
            .from('trash')
            .select('*')
            .eq('id', id)
            .eq('user_id', userId)
            .single();

        if (!trashItem) {
            return res.status(404).json({ error: 'Trash item not found' });
        }

        // Delete note permanently
        await supabase.from('notes').delete().eq('id', trashItem.original_note_id);

        // Remove from trash
        await supabase.from('trash').delete().eq('id', id);

        res.json({ success: true, message: 'Note permanently deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
