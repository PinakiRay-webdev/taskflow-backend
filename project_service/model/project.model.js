import mongoose from "mongoose";

const projectModel = mongoose.Schema({
  projectName: {
    type: String,
    required: [true, "please enter the name of your project"],
  },
  ownerId: {
    type: String,
    required: [true, "please enter the name the project owner"],
  },
  member: [
    {
      userId: {
        type: String,
        required: [true, "please provide the member"],

      },
      role: {
        type: String,
        enum: ["member", "admin"],
      },
    },
  ],
}, {
    timestamps: true
});

const PROJECTDB = mongoose.model('PROJECTDB', projectModel)

export default PROJECTDB