import express from 'express';
import ToDoController from '../controllers/ToDoController.js';

const router = express.Router();

router.get('/', ToDoController.listar);
router.post('/', ToDoController.criar);
router.get('/:id', ToDoController.buscarPorId);
router.put('/:id', ToDoController.atualizar);
router.delete('/:id', ToDoController.deletar);

export default router;