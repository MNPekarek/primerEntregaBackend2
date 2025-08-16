import express from 'express';
import { crearUsuario } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/usuarios', crearUsuario);

export default router;