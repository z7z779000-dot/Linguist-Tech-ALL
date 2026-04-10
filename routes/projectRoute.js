import express from 'express';
const router = express.Router();

// استيراد كل الدوال من الـ Controller
import { 
    createProject, 
    getMyProjects, 
    updateProject, 
    deleteProject 
} from '../controllers/projectController.js';

// استيراد حماية الحساب
import { protect } from '../middleware/auth.js'; 

// --- جميع الروابط أدناه محمية (لازم يكون المترجم مسجل دخول) ---

// 1. إضافة مشروع جديد (POST)
router.post('/add', protect, createProject);

// 2. جلب مشاريع المترجم الحالي فقط (GET)
router.get('/my', protect, getMyProjects);

// 3. تعديل مشروع معين (PUT) - نرسل الـ ID في الرابط
router.put('/:id', protect, updateProject);

// 4. حذف مشروع معين (DELETE) - نرسل الـ ID في الرابط
router.delete('/:id', protect, deleteProject);

export default router;