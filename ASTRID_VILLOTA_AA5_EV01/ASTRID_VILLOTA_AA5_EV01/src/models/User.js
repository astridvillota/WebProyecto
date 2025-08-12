const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  contrasena: { type: String, required: true },
  rol: { type: String, enum: ['paciente','medico','admin'], default: 'paciente' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
