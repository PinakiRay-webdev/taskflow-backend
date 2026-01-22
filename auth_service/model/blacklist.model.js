import mongoose from "mongoose";

const blackListModel = mongoose.Schema(
  {
    token: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const BLACKLISTDB = mongoose.model("BLACKLISTDB", blackListModel)

export default BLACKLISTDB
