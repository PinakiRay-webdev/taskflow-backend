import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import AUTHDB from "../model/auth.model.js";
import BLACKLISTDB from "../model/blacklist.model.js";

dotenv.config();

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
      throw new Error("unauthorized");
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const user = await AUTHDB.findById(decode.id).select("-password");

    if (!user) {
      throw new Error("unauthorized");
    }

    const isBlacklist = await BLACKLISTDB.findOne({ token });

    if (isBlacklist) {
      throw new Error("unauthorized");
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(404).send({ status: "error", message: error.message });
  }
};

export default protect;
