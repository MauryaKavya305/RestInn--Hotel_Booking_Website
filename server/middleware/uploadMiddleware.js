import multer from "multer";

// Configure how uploaded files should be stored
const storage = multer.diskStorage({
    // Decide the folder where uploaded files will be saved
    destination: (req, file, callback) => {
        callback(null, "uploads/");
    },

    // Decide the filename of the uploaded file
    filename: (req, file, callback) => {
        // Create a unique filename using current timestamp
        const uniqueFileName = Date.now() + "-" + file.originalname;
        callback(null, uniqueFileName);
    },
});

// Create multer middleware using the storage configuration
const upload = multer({storage: storage});

export default upload;