import mongoose from "mongoose";

const connectDatabase = async () => {
    try {
        // تأكدي أن MONGO_URI مكتوبة صح في ملف .env
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

export default connectDatabase;