const mongoose = require("mongoose");

const IdeaScehma = new mongoose.Schema (
    {
        title : {
            type : string ,
            required : true ,
                },
        description : {
            type : string ,
                    },
        tags : [Srring],
        User : {
            type: mongoose.Schema.Types.objectId,
            ref : "User", 
                },
    },
    {timestamps : true}

);
module.exports = mongoose.model("Idea", IdeaScehma)