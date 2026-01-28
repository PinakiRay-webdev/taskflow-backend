import dotenv from "dotenv";
import AUTHDB from "../model/auth.model.js";
import bcrypt, { hash } from "bcrypt";
import jwt from "jsonwebtoken";
import BLACKLISTDB from "../model/blacklist.model.js";

dotenv.config();

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const isUser = await AUTHDB.findOne({ email });

    if (isUser) {
      throw new Error(`The user with email id ${email} is already present`);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const registeredUser = await new AUTHDB({
      name,
      email,
      password: hashedPassword,
    });

    registeredUser.save();

    const userResponse = registeredUser.toObject();

    delete userResponse.password;

    const token = jwt.sign({ id: userResponse._id }, process.env.JWT_SECRET, {
      expiresIn: "1hr",
    });

    res.cookie("token", token, { httpOnly: true });

    res.status(201).send({ status: "success", userResponse, token });
  } catch (error) {
    res.status(400).send({ satus: "error", message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await AUTHDB.findOne({ email });

    if (!user) {
      throw new Error(`Email is not registered. Register your account first!`);
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      throw new Error(`Invalid password`);
    }

    const userResponse = user.toObject();

    delete userResponse.password;

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1hr",
    });

    res.cookie('token', token)

    res.status(200).send({ status: "success", userResponse, token });
  } catch (error) {
    res.status(404).send({ status: "success", message: error.message });
  }
};

export const logout = async (req, res) => {
  try {
    const token = req.cookies.token;
    if(!token){
      throw new Error(`User is already logged out`)
    }

    const blackListedUser = await new BLACKLISTDB({token})

    blackListedUser.save()
    
    res.clearCookie('token')
    
    res.status(200).send({status: 'success', message: 'successfully logged out'})
    
  } catch (error) {
    res.status(500).send({status: 'error', message: error.message})
  }
};

export const displayAllUser = async(req,res) =>{
  try {
    const response = await AUTHDB.find()
    res.status(200).send({status: 'success', response})
  } catch (error) {
    res.status(400).send({status: 'error', message: error.message})
  }
}

export const viewProfile = (req,res) =>{
  try {
    res.status(200).send({status: 'success', profile: req.user})
  } catch (error) {
    res.status(500).send({status: 'error', message: error.message})
  }
}