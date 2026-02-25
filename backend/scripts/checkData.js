const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

async function checkData() {
  await mongoose.connect(process.env.MONGODB_URI);
  const count = await Product.countDocuments();
  console.log("Product count is:", count);
  mongoose.connection.close();
}
checkData().catch(console.error);
