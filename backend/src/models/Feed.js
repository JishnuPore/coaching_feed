import mongoose from "mongoose";

const feedSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  }
}, {
  timestamps: true
});

export default mongoose.model("Feed", feedSchema);
