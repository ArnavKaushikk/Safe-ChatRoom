const express = require('express');
const router = express.Router();

import { sendMessage, getMessages } from '../controllers/messageController.js';

router.post('/addmsg' , sendMessage);
router.get('/getmsg/:conversationId' , getMessages);

module.exports = router;