
const imagekit = require("../config/imagekit");

const uploadToImageKit = async (file) => {
  const result = await imagekit.upload({
    file: file.buffer,
    fileName: file.originalname,
    folder: "/ecotrack/materials",
    useUniqueFileName: true,
  });

  return {
    url: result.url,
    fileId: result.fileId,
    name: result.name,
    fileType: file.mimetype,
  };
};

module.exports = uploadToImageKit;
