import Project from "../models/projectModel.js";

// 1. إضافة مشروع جديد
export const createProject = async (req, res) => {
    try {
        const { title, sourceLang, targetLang, status, deadline } = req.body;
        
        const project = await Project.create({
            title,
            sourceLang,
            targetLang,
            status,
            deadline,
            owner: req.user._id 
        });

        res.status(201).json({ success: true, data: project });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 2. تحديث مشروع
export const updateProject = async (req, res) => {
    try {
        let project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: "المشروع غير موجود" });

        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "غير مسموح لك بالتعديل" });
        }

        project = await Project.findByIdAndUpdate(req.params.id, req.body, { 
            new: true, 
            runValidators: true 
        });

        res.status(200).json({ success: true, data: project });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 3. جلب مشاريع المترجم (تم التعديل لإضافة البحث والفلترة والترتيب) 🚀
export const getMyProjects = async (req, res) => {
    try {
        const { search, status, sort } = req.query;
        
        // البدء بالاستعلام الأساسي (المشاريع التي يملكها المستخدم فقط)
        let query = { owner: req.user._id };

        // إضافة ميزة البحث بالعنوان (إذا أرسل المستخدم كلمة في الرابط)
        if (search) {
            query.title = { $regex: search, $options: "i" }; // "i" تعني بحث غير حساس للحروف
        }

        // إضافة ميزة الفلترة بالحالة (Pending, Completed, etc.)
        if (status) {
            query.status = status;
        }

        // تنفيذ الاستعلام مع ميزة الترتيب (الافتراضي هو الأحدث أولاً)
        // -createdAt تعني من الأحدث للأقدم
        const projects = await Project.find(query).sort(sort || "-createdAt");

        res.status(200).json({ 
            success: true, 
            count: projects.length, 
            data: projects 
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 4. حذف مشروع
export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: "المشروع غير موجود" });

        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "غير مسموح لك بالحذف" });
        }

        await project.deleteOne();
        res.status(200).json({ success: true, message: "تم حذف المشروع بنجاح 🗑️" });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};