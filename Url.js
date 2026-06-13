import mongoose from "mongoose";

const schema = mongoose.Schema({
  shortCode: String,
  longUrl: String,
  email: String,
});

const Url = mongoose.model("urlims", schema);

export default Url;