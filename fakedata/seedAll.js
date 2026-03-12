const mongoose = require("mongoose");
const { faker } = require("@faker-js/faker");

const User = require("../models/User");
const Annonce = require("../models/Annonce");
const Entreprise = require("../models/Entreprise");
const Category = require("../models/Category");
const Message = require("../models/Message");
const Notification = require("../models/Notification");
const Comment = require("../models/Comment");

mongoose
  .connect("mongodb://localhost:27017/rentall")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

async function seed() {
  // مسح جميع البيانات القديمة
  await User.deleteMany();
  await Annonce.deleteMany();
  await Entreprise.deleteMany();
  await Category.deleteMany();
  await Message.deleteMany();
  await Notification.deleteMany();
  await Comment.deleteMany();

  console.log("Old data cleared");

  // =========================
  // Users
  // =========================
  for (let i = 1; i <= 5; i++) {
    await User.create({
      id: i,
      name: faker.person.firstName(),
      prenom: faker.person.lastName(),
      email: faker.internet.email(),
      password: "123456",
      telephone: faker.number.int({ min: 600000000, max: 699999999 }),
      genre: faker.helpers.arrayElement(["homme", "femme"]),
      date_naissance: faker.date.past({
        years: 30,
        refDate: new Date("2005-01-01"),
      }),
      carte_identite: "uploads/carte_" + i + ".jpg",
      profile_photo: "uploads/profile_" + i + ".jpg",
      bio: faker.lorem.sentence(),
      role: "user",
      createdAt: new Date(),
    });
  }

  // =========================
  // Entreprises
  // =========================
  for (let i = 1; i <= 3; i++) {
    await Entreprise.create({
      id: i,
      name: faker.company.name(),
      email: faker.internet.email(),
      type: "location",
      city: faker.location.city(),
      phone: faker.number.int({ min: 600000000, max: 699999999 }),
      nom_commercial: faker.company.name(),
      createdAt: new Date(),
    });
  }

  // =========================
  // Categories
  // =========================
  for (let i = 1; i <= 5; i++) {
    await Category.create({
      id: i,
      name: faker.commerce.department(),
      icon: "uploads/icon_" + i + ".png",
    });
  }

  // =========================
  // Annonces
  // =========================
  for (let i = 1; i <= 10; i++) {
    await Annonce.create({
      id: i,
      title: faker.lorem.words(3),
      description: faker.lorem.sentences(2),
      price: faker.number.int({ min: 1000, max: 10000 }),
      city: faker.location.city(),
      categoryId: faker.number.int({ min: 1, max: 5 }),
      ownerId: faker.number.int({ min: 1, max: 5 }),
      ownerType: faker.helpers.arrayElement(["user", "entreprise"]),
      images: ["uploads/annonce_" + i + ".jpg"],
      status: faker.helpers.arrayElement(["active", "inactive"]),
      isBoosted: faker.datatype.boolean(),
      boostExpireAt: faker.date.future(),
      views: faker.number.int({ min: 0, max: 500 }),
      position: {
        lat: parseFloat(faker.location.latitude()),
        lng: parseFloat(faker.location.longitude()),
      },
      createdAt: new Date(),
    });
  }

  // =========================
  // Messages
  // =========================
  for (let i = 1; i <= 10; i++) {
    await Message.create({
      id: i,
      senderId: faker.number.int({ min: 1, max: 5 }),
      receiverId: faker.number.int({ min: 1, max: 5 }),
      content: faker.lorem.sentence(),
      createdAt: new Date(),
    });
  }

  // =========================
  // Notifications
  // =========================
  for (let i = 1; i <= 5; i++) {
    await Notification.create({
      id: i,
      userId: faker.number.int({ min: 1, max: 5 }),
      content: faker.lorem.sentence(),
      read: faker.datatype.boolean(),
      createdAt: new Date(),
    });
  }

  // =========================
  // Comments
  // =========================
  for (let i = 1; i <= 10; i++) {
    await Comment.create({
      id: i,
      annonceId: faker.number.int({ min: 1, max: 10 }),
      userId: faker.number.int({ min: 1, max: 5 }),
      content: faker.lorem.sentence(),
      createdAt: new Date(),
    });
  }

  console.log("All fake data inserted!");
  process.exit();
}

seed();
