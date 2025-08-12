const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  fecha: { type: Date, required: true },
  hora: { type: String, required: true },
  estado: { type: String, enum: ['agendada','cancelada','realizada'], default: 'agendada' },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  medico: { type: String, required: true },
  especialidad: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
