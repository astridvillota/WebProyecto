const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const User = require('../models/User');

const registerSchema = Joi.object({
  nombre: Joi.string().min(3).required(),
  correo: Joi.string().email().required(),
  contrasena: Joi.string().min(6).required(),
  rol: Joi.string().valid('paciente','medico','admin')
});

exports.register = async (req, res) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { nombre, correo, contrasena, rol } = req.body;
    const existing = await User.findOne({ correo });
    if (existing) return res.status(409).json({ message: 'Correo ya registrado' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(contrasena, salt);

    const user = new User({ nombre, correo, contrasena: hashed, rol });
    await user.save();
    res.status(201).json({ message: 'Usuario registrado' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

const loginSchema = Joi.object({
  correo: Joi.string().email().required(),
  contrasena: Joi.string().required()
});

exports.login = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { correo, contrasena } = req.body;
    const user = await User.findOne({ correo });
    if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

    const valid = await bcrypt.compare(contrasena, user.contrasena);
    if (!valid) return res.status(401).json({ message: 'Credenciales inválidas' });

    const token = jwt.sign({ userId: user._id, rol: user.rol }, process.env.JWT_SECRET || 'secret', { expiresIn: '8h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
