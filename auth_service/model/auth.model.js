import mongoose from "mongoose";

const authModel = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "please enter your name"],
    },
    email: {
      type: String,
      required: [true, "please enter your email"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "please enter your password"],
    },
  },
  {
    timestamps: true,
  },
);

const AUTHDB = mongoose.model('AUTHDB', authModel)

export default AUTHDB
