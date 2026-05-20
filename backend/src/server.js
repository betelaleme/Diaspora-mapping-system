const app = require("./app");
const User = require("./models/userModel");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

(async () => {
    try {
        await connectDB(); // wait for DB
        await User.createDefaultSuperAdmin(); // only run after connection

        app.listen(PORT, () => {
            console.log(`Server Running on Port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
})();