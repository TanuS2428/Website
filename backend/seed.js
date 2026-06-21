require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Memory = require('./models/Memory');
const Photo = require('./models/Photo');

const brainDir = 'C:\\Users\\virbh\\.gemini\\antigravity-ide\\brain\\8e9b4895-9489-40ad-a6f6-f01eabb000e4';
const uploadDir = path.join(__dirname, 'uploads');

// Create uploads directory if not exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Maps files from brain directory to backend/uploads
const fileMap = {
  'media__1782050534990.jpg': 'father_birthday.jpg',
  'media__1782050396515.jpg': 'my_birthday.jpg',
  'media__1782050597056.jpg': 'college_admission.jpg',
  'media__1782050605647.jpg': 'secret_surprise.jpg'
};

const copyImages = () => {
  console.log('Copying seed images from brain directory...');
  Object.keys(fileMap).forEach((srcName) => {
    const srcPath = path.join(brainDir, srcName);
    const destPath = path.join(uploadDir, fileMap[srcName]);

    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied: ${srcName} -> ${fileMap[srcName]}`);
    } else {
      console.warn(`Warning: Source seed image not found: ${srcPath}`);
    }
  });
};

const seedData = async () => {
  try {
    // 1. Copy files
    copyImages();

    // 2. Connect to Database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/father_day_tribute');
    console.log('Database connected for seeding.');

    // 3. Clear existing data
    await Memory.deleteMany({});
    await Photo.deleteMany({});
    console.log('Cleared existing memories and photos.');

    // 4. Create timeline memories
    const memories = [
      {
        year: 'March 2009',
        title: 'School Admission',
        description: 'Papa ne mera haath pakad kar mujhe school mein admission dilaya. Yeh meri zindagi ke sabse important safaron mein se ek tha.',
        imageUrl: '' // Removed photo usage
      },
      {
        year: '7 March',
        title: "Father's Birthday",
        description: 'Ek khaas din jis din mere superhero is duniya mein aaye.',
        imageUrl: '/uploads/father_birthday.jpg'
      },
      {
        year: '13 March',
        title: 'My Birthday',
        description: 'Hum dono ka birthday ek hi month mein aata hai, jo March ko mere liye aur bhi special bana deta hai.',
        imageUrl: '/uploads/my_birthday.jpg'
      },
      {
        year: '4 September 2024',
        title: 'College Admission',
        description: 'Papa ne mujhe college mein admission dilaya aur mere sapno ko ek nayi udaan di.',
        imageUrl: '/uploads/college_admission.jpg'
      }
    ];

    const seededMemories = await Memory.insertMany(memories);
    console.log(`Seeded ${seededMemories.length} timeline memories.`);

    // 5. Create photos (gallery + secret surprise)
    const photos = [
      {
        url: '/uploads/my_birthday.jpg',
        caption: 'Selfie with Papa ❤️',
        isSecret: false
      },
      {
        url: '/uploads/father_birthday.jpg',
        caption: 'My Hero Papa 💪',
        isSecret: false
      },
      {
        url: '/uploads/college_admission.jpg',
        caption: 'Papa & Mummy 🌸',
        isSecret: false
      },
      {
        url: '/uploads/secret_surprise.jpg',
        caption: 'A wonderful moment together ❤️',
        isSecret: true // The secret surprise photo!
      }
    ];

    const seededPhotos = await Photo.insertMany(photos);
    console.log(`Seeded ${seededPhotos.length} gallery photos (including secret surprise image).`);

    console.log('Seeding completed successfully! 🎉');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
