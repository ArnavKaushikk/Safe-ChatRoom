const mongoose = require('mongoose');
const User = require('./User');
const Message = require('./ChatMessageModel');
const ConversationSchema = new mongoose.Schema({
    members:[
        {type: mongoose.Schema.Types.ObjectId,ref: "User",},
    ],
    messages:[
        {type: mongoose.Schema.Types.ObjectId,ref: "Message",},
    ]
},
{
    timestamps: true,
}
);
module.exports = mongoose.model("Conversation", ConversationSchema);
