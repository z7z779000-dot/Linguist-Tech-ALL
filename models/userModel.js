import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from "validator";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "يرجى إدخال الاسم"],
        maxLength: [30, "الاسم لا يمكن أن يتجاوز 30 حرفاً"],
    },
    email: {
        type: String,
        required: [true, "يرجى إدخال البريد الإلكتروني"],
        unique: true,
        validate: [validator.isEmail, "يرجى إدخال بريد إلكتروني صحيح"],
    },
    password: {
        type: String,
        required: [true, "يرجى إدخال كلمة المرور"],
        minLength: [8, "كلمة المرور يجب أن تكون 8 رموز على الأقل"],
        select: false,
    },
    role: {
        type: String,
        enum: {
            values: ["Linguist", "Admin"],
            message: "يرجى اختيار الدور الصحيح: إما Linguist أو Admin"
        },
        default: "Linguist",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// تشفير كلمة المرور قبل الحفظ
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        next();
    }
    this.password = await bcrypt.hash(this.password, 10);
});

// مقارنة كلمة المرور عند تسجيل الدخول
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// توليد توكن JWT
userSchema.methods.getJwtToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_TIME,
    });
};

export default mongoose.model("User", userSchema);