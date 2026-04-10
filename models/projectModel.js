import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: [true, "يرجى إضافة عنوان للمشروع"] 
    },
    sourceLang: { 
        type: String, 
        required: [true, "يرجى تحديد اللغة المصدر"] 
    },
    targetLang: { 
        type: String, 
        required: [true, "يرجى تحديد اللغة الهدف"] 
    },
    // حالة المشروع: (معلق، قيد التنفيذ، مكتمل)
    status: { 
        type: String, 
        enum: ['Pending', 'In Progress', 'Completed'], 
        default: 'Pending' 
    },
    // موعد التسليم
    deadline: { 
        type: Date 
    },
    // ربط المشروع بالمترجم اللي أنشأه
    owner: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    }
}, { timestamps: true });

const Project = mongoose.model("Project", projectSchema);
export default Project;