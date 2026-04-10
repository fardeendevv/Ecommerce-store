import UserModel from "../models/User.js"
import bcrypt from 'bcryptjs'

const Register = async (req, res) => {
    try {
        const { userName, email, password } = req.body
        if (!userName || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }

        const existingUser = await UserModel.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new UserModel({
            userName,
            email,
            password: hashedPassword
        })
        await newUser.save()
        res.status(201).json({ success: true, message: "User registered successfully", user: newUser })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}
const Login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }

        const foundUser = await UserModel.findOne({ email })
        if (!foundUser) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        const checkPassword = await bcrypt.compare(password, foundUser.password)
        if (!checkPassword) {
            return res.status(401).json({ success: false, message: "Invalid password" })
        }

        res.status(200).json({ success: true, message: "User login successfully", user: foundUser })
    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: "Internal server error" })
    }
}

export { Register, Login }