import mongoose from "mongoose";

const Stringrequired = {
  type: String,
  required: true,
};

const schema = new mongoose.Schema({
  name: Stringrequired,
  email: {
    ...Stringrequired,
    unique: true,
  },
  password: {
    ...Stringrequired,
    select: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const User = mongoose.model("User", schema);
