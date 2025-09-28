import uploadToCloudinary from '../utils/cloudinary.js';

class UploadService {
  async uploadImage(file) {
    return await uploadToCloudinary(file.buffer, 'uploads');
  }
}

const uploadService = new UploadService();
export default uploadService;
