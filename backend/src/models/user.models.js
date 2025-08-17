import mongoose from 'mongoose';

const userSchemaTesting = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  }
});

const User = mongoose.model('User', userSchemaTesting);

export default User;
