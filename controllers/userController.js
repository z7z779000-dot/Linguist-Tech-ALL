import User from "../models/userModel.js";

// إنشاء مستخدم جديد وإرسال التوكن
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const user = await User.create({
            name,
            email,
            password,
            role
        });

        // توليد التوكن
        const token = user.getJwtToken();

        res.status(201).json({
            success: true,
            message: "تم تسجيل المستخدم بنجاح! 🎉",
            token, // إرسال التوكن للمستخدم
            user,
        });
        
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// تسجيل الدخول وإرسال التوكن
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "يرجى إدخال البريد الإلكتروني وكلمة المرور" });
        }

        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
        }

        const isPasswordMatched = await user.comparePassword(password);

        if (!isPasswordMatched) {
            return res.status(401).json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
        }

        // توليد التوكن
        const token = user.getJwtToken();

        res.status(200).json({
            success: true,
            message: "تم تسجيل الدخول بنجاح! 🚀",
            token, // إرسال التوكن هنا أيضاً
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// جلب بيانات المستخدم الحالي (Profile)
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};