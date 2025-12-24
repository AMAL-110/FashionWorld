// models/Registration.js 
 
const mongoose = require("mongoose"); 
 
// Define the structure of a registration document 
const registrationSchema = new mongoose.Schema( 
  { 
    fullName: { 
      type: String, 
      required: true, 
      trim: true, 
    },  
    era: { 
      type: String, 
      required: true, 
      trim: true, 
    }, 
    reason: { 
      type: String, 
      default: "", 
      trim: true, 
    }, 
  }, 
  { 
    timestamps: true, // adds createdAt and updatedAt 
  } 
); 
 
// Export the model 
module.exports = mongoose.model("Registration", registrationSchema);
