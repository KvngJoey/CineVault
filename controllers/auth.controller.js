import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const register = async (req, res, next) => {
    try {
        const {username, email, password} = req.body
        const uEmail = await User.findOne({email})

        if (uEmail != null) {
            return res.status(400).json({error: "Email is already registered"})
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword
        })

        res.status(201).json({
            message: "User registered sucessfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        })
        
    } catch (err) {
        next(err)
    }
}

export const login = async (req, res, next) => {
    try {
        const { email, password} = req.body
        const user = await User.findOne ({email})

        if (!user) {
            return res.status(400).json({error: "Invalid email or password"})
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({ error: "Invalid email or passowrd"})
        }

        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        )

        res.json({
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        })

    } catch (err) {
        next(err)
    }
}