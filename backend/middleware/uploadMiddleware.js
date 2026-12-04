const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const { cloudinary, CLOUDINARY_FOLDER } = require("../config/cloudinary");

const allowedExtensions = [
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
  ".txt",
  ".csv",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
];

// Files are held in memory, then streamed straight to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExtensions.includes(ext)) return cb(null, true);
    cb(new Error(`File type ${ext || "unknown"} is not allowed`));
  },
  limits: { fileSize: 10 * 1024 * 1024, files: 5 },
});

const uploadOne = (file) =>
  new Promise((resolve, reject) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const isRaw = ![".pdf", ".png", ".jpg", ".jpeg", ".webp", ".gif"].includes(
      ext
    );
    const id = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;

    const stream = cloudinary.uploader.upload_stream(
      {
        // Creates the pulsework > tasks folders in the Media Library
        asset_folder: CLOUDINARY_FOLDER,
        public_id: `${CLOUDINARY_FOLDER}/${id}${isRaw ? ext : ""}`,
        resource_type: isRaw ? "raw" : "auto",
        use_filename: false,
      },
      (error, result) => (error ? reject(error) : resolve(result))
    );
    stream.end(file.buffer);
  });

// Uploads req.files to Cloudinary and returns attachment records for MongoDB
const uploadToCloudinary = async (files = [], userId) => {
  const results = await Promise.all(files.map(uploadOne));
  return results.map((r, i) => ({
    originalName: files[i].originalname,
    url: r.secure_url,
    publicId: r.public_id,
    resourceType: r.resource_type,
    mimeType: files[i].mimetype,
    size: files[i].size,
    uploadedBy: userId,
  }));
};

const deleteFromCloudinary = async (attachments = []) => {
  await Promise.all(
    attachments.map((a) =>
      cloudinary.uploader
        .destroy(a.publicId, { resource_type: a.resourceType || "image" })
        .catch((err) => console.error("Cloudinary delete failed:", err.message))
    )
  );
};

module.exports = { upload, uploadToCloudinary, deleteFromCloudinary };
