const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "rajalabandishreya2005@gmail.com",
        pass: "laxmimuttu0728",
    },
});

transporter.verify((error, success) => {
    if (error) {
        console.log("Error:", error);
    } else {
        console.log("Server is ready to take messages");
    }
});