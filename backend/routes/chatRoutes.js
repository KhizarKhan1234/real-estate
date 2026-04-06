import express from 'express';
import mongoose from 'mongoose';
import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import Seller from '../models/Seller.js';
import Agency from '../models/Agency.js';

const router = express.Router();

// Helper to populate participants from Seller collection
const populateChatParticipants = async (chatDocs, currentSellerId) => {
    if (!chatDocs) return [];
    
    return Promise.all(chatDocs.map(async (chat) => {
        const chatObj = chat.toObject ? chat.toObject() : { ...chat };
        const participants = await Promise.all((chat.participants || []).map(async (idToSearch) => {
            if (!idToSearch) return { name: 'Unknown Seller' };

            // Try Seller collection
            let participant = await Seller.findById(idToSearch).select('name email profileImage').lean();
            
            if (participant) {
                return { ...participant, _id: idToSearch };
            }
            
            return { _id: idToSearch, name: 'Seller' };
        }));

        chatObj.participants = participants;

        // Determine chat display name (the other participant)
        if (currentSellerId && chatObj.participants) {
            const other = chatObj.participants.find(p => p && String(p._id) !== String(currentSellerId));
            chatObj.chatName = other?.name || "Seller";
        }

        return chatObj;
    }));
};

// @desc    Get all chats for logged-in seller
// @route   GET /api/chats
// @access  Private
router.get('/', async (req, res) => {
    try {
        const { sellerId } = req.query;
        if (!sellerId) return res.status(400).json({ message: "sellerId required" });

        // Find chats where sellerId is in participants
        const chats = await Chat.find({ participants: { $in: [sellerId] } })
            .populate('propertyId', 'title images price') // key details
            .sort({ updatedAt: -1 })
            .lean();

        const populatedChats = await populateChatParticipants(chats, sellerId);
        res.json(populatedChats.filter(c => c !== null));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Admin ONLY: Get all chats in the system
router.get('/all', async (req, res) => {
    try {
        const chats = await Chat.find()
            .populate('propertyId', 'title images price')
            .sort({ updatedAt: -1 });

        const populatedChats = await populateChatParticipants(chats);
        res.json(populatedChats.filter(c => c !== null));
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get messages for a specific chat
router.get('/:chatId/messages', async (req, res) => {
    try {
        const { chatId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(chatId)) {
            return res.status(400).json({ message: "Invalid chatId" });
        }
        const messages = await Message.find({ chatId }).sort({ timestamp: 1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get Admin ID (for sellers to start chat)
router.get('/admin-id', async (req, res) => {
    try {
        const admin = await Seller.findOne({ role: 'admin' }).select('_id name');
        if (!admin) return res.status(404).json({ message: "Admin not found" });
        res.json(admin);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// @desc    Initiate or get a chat
// @route   POST /api/chats/initiate
// @access  Private
router.post('/initiate', async (req, res) => {
    try {
        const { senderId, receiverId, propertyId } = req.body;

        if (!senderId || !receiverId) {
            return res.status(400).json({ message: "senderId and receiverId are required" });
        }

        // Build query for finding existing chat
        const query = {
            participants: { $all: [senderId, receiverId] }
        };

        // Only include propertyId if it's a valid ObjectId
        if (propertyId && mongoose.Types.ObjectId.isValid(propertyId)) {
            query.propertyId = propertyId;
        } else {
            query.propertyId = { $exists: false };
        }

        let chat = await Chat.findOne(query);

        if (!chat) {
            const newChatData = {
                participants: [senderId, receiverId]
            };
            if (propertyId && mongoose.Types.ObjectId.isValid(propertyId)) {
                newChatData.propertyId = propertyId;
            }
            chat = await Chat.create(newChatData);
        }

        const populated = await populateChatParticipants([chat], senderId);
        res.status(200).json(populated[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;

