const Joi = require('joi');
const Appointment = require('../models/Appointment');

const appointmentSchema = Joi.object({
  fecha: Joi.date().required(),
  hora: Joi.string().required(),
  medico: Joi.string().required(),
  especialidad: Joi.string().optional()
});

exports.createAppointment = async (req, res) => {
  try {
    const { error } = appointmentSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const appointment = new Appointment({
      fecha: req.body.fecha,
      hora: req.body.hora,
      medico: req.body.medico,
      especialidad: req.body.especialidad,
      usuario: req.user.userId
    });
    await appointment.save();
    res.status(201).json({ message: 'Cita creada', appointment });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ usuario: req.user.userId }).populate('usuario','nombre correo');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const id = req.params.id;
    const update = req.body;
    const appointment = await Appointment.findOneAndUpdate({ _id: id, usuario: req.user.userId }, update, { new: true });
    if (!appointment) return res.status(404).json({ message: 'Cita no encontrada' });
    res.json({ message: 'Cita actualizada', appointment });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const id = req.params.id;
    const appointment = await Appointment.findOneAndDelete({ _id: id, usuario: req.user.userId });
    if (!appointment) return res.status(404).json({ message: 'Cita no encontrada' });
    res.json({ message: 'Cita eliminada' });
  } catch (err) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};
