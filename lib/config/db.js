import mongoose from "mongoose";

export  const ConnectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://Tawanda:Tawa09876@cluster0.kc4jtnn.mongodb.net/blog-app', {
            tls: true,
            tlsAllowInvalidCertificates: false,
        });
        console.log("DB Connected");
    } catch (error) {
        console.error("DB Connection Error:", error);
        throw error;
    }
}
