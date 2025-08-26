const user = require('../models/user');
// const user = require('../models/user')
const generateToken = require('../utils/generateToken')

exports.registerUser = async (req, res) =>{
    try {
        const {name, email, password} = req.body;
        if(!email || !name || !password){
            return res.status(400).json('Credentials are missing');
        }

        const existingUser = await user.findOne({email});
        if(existingUser){
            return res.status(400).json({message: 'Email is already registered'})
        }

        const newUser = new user({
            name, email, password
        })
        await newUser.save();

    const token = generateToken(user._id);
        res.status(201).json({
      newUser: { id: newUser._id, name: newUser.name, email: newUser.email},
      token
    });
        
    } catch (error) {
        console.error('There is something problem in creating user', error)
    }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing email or password' });

    const loginuser = await user.findOne({ email });
    if (!loginuser) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await loginuser.comparePassword(password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(loginuser._id);
    res.json({
      user: { id: loginuser._id, name: loginuser.name, email: loginuser.email },
      token
    });
  } catch (err) {
    console.error("There is some error in login", err)
  }
};