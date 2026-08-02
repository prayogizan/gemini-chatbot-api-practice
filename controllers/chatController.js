import { generateChatResponse } from '../services/geminiService.js';

/**
 * Controller to handle the chat API endpoint.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
export const handleChat = async (req, res) => {
    const { conversation } = req.body;

    try {
        // Validate incoming data
        if (!conversation || !Array.isArray(conversation)) {
            return res.status(400).json({ error: 'Messages must be an array' });
        }

        // Call the AI service to get the response
        const aiResponseText = await generateChatResponse(conversation);

        // Send the AI's response back to the client
        res.status(200).json({ result: aiResponseText });

    } catch (e) {
        console.error('Error generating AI response:', e);
        // Provide a meaningful error message
        res.status(500).json({ error: e.message || 'Internal Server Error' });
    }
};
