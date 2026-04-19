const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const session = require('express-session');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
}));

// View engine setup (for serving HTML)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MongoDB Connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/meal-kit';

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    initializeSampleData();
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Serve main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'cart.html'));
});

app.get('/orders', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'orders.html'));
});

app.get('/auth', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'auth.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

// Initialize sample data
async function initializeSampleData() {
  const Product = require('./models/Product');
  
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      console.log('📦 Seeding sample meal kits...');
      
      const sampleProducts = [
        {
          name: 'Garlic Butter Pasta Primavera',
          description: 'Fresh seasonal vegetables tossed with al dente pasta in a silky garlic butter sauce',
          price: 499,
          category: 'vegetarian',
          cookTime: '20 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Fresh Pasta', quantity: '300', unit: 'g' },
            { name: 'Seasonal Vegetables Mix', quantity: '200', unit: 'g' },
            { name: 'Garlic', quantity: '3', unit: 'cloves' },
            { name: 'Butter', quantity: '40', unit: 'g' },
            { name: 'Parmesan Cheese', quantity: '50', unit: 'g' }
          ],
          spiceMix: 'Italian herbs blend',
          recipeSteps: [
            { step: 1, instruction: 'Bring water to boil and add salt' },
            { step: 2, instruction: 'Cook pasta according to package instructions' },
            { step: 3, instruction: 'Sauté garlic in butter for 1 minute' },
            { step: 4, instruction: 'Add vegetables and cook for 5 minutes' },
            { step: 5, instruction: 'Toss pasta with vegetables and sauce' },
            { step: 6, instruction: 'Top with Parmesan and serve hot' }
          ],
          nutritionInfo: {
            calories: '420',
            protein: '12g',
            fat: '18g',
            carbs: '52g'
          }
        },
        {
          name: 'Thai Green Chicken Curry',
          description: 'Tender chicken in aromatic coconut green curry with fresh ingredients',
          price: 599,
          category: 'non-vegetarian',
          cookTime: '25 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Chicken Breast', quantity: '300', unit: 'g' },
            { name: 'Coconut Milk', quantity: '200', unit: 'ml' },
            { name: 'Thai Green Curry Paste', quantity: '3', unit: 'tbsp' },
            { name: 'Bell Peppers', quantity: '150', unit: 'g' },
            { name: 'Basil Leaves', quantity: '10', unit: 'leaves' }
          ],
          spiceMix: 'Thai Green Curry blend',
          recipeSteps: [
            { step: 1, instruction: 'Cut chicken into bite-sized pieces' },
            { step: 2, instruction: 'Heat oil and cook curry paste for 1 minute' },
            { step: 3, instruction: 'Add chicken and cook until 50% done' },
            { step: 4, instruction: 'Pour coconut milk and simmer' },
            { step: 5, instruction: 'Add vegetables and cook for 8-10 minutes' },
            { step: 6, instruction: 'Garnish with basil and serve with rice' }
          ],
          nutritionInfo: {
            calories: '480',
            protein: '35g',
            fat: '22g',
            carbs: '25g'
          }
        },
        {
          name: 'Mediterranean Quinoa Bowl',
          description: 'Protein-packed quinoa with roasted vegetables and feta cheese',
          price: 449,
          category: 'vegetarian',
          cookTime: '22 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Quinoa', quantity: '150', unit: 'g' },
            { name: 'Cherry Tomatoes', quantity: '150', unit: 'g' },
            { name: 'Cucumber', quantity: '100', unit: 'g' },
            { name: 'Feta Cheese', quantity: '80', unit: 'g' },
            { name: 'Olive Oil', quantity: '3', unit: 'tbsp' }
          ],
          spiceMix: 'Mediterranean herbs',
          recipeSteps: [
            { step: 1, instruction: 'Rinse quinoa and cook with 1:2 water ratio' },
            { step: 2, instruction: 'While cooking, chop all vegetables' },
            { step: 3, instruction: 'Roast tomatoes with olive oil for 10 minutes' },
            { step: 4, instruction: 'Cook quinoa until fluffy (15 mins)' },
            { step: 5, instruction: 'Combine cooked quinoa with vegetables' },
            { step: 6, instruction: 'Top with feta cheese and serve' }
          ],
          nutritionInfo: {
            calories: '380',
            protein: '14g',
            fat: '16g',
            carbs: '45g'
          }
        },
        {
          name: 'Grilled Salmon with Asparagus',
          description: 'Fresh Atlantic salmon fillet with roasted asparagus and lemon butter',
          price: 749,
          category: 'non-vegetarian',
          cookTime: '18 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Salmon Fillets', quantity: '250', unit: 'g' },
            { name: 'Fresh Asparagus', quantity: '200', unit: 'g' },
            { name: 'Butter', quantity: '30', unit: 'g' },
            { name: 'Lemon', quantity: '1', unit: 'whole' },
            { name: 'Garlic', quantity: '2', unit: 'cloves' }
          ],
          spiceMix: 'Herbs de Provence',
          recipeSteps: [
            { step: 1, instruction: 'Preheat oven to 200°C' },
            { step: 2, instruction: 'Prepare lemon butter sauce' },
            { step: 3, instruction: 'Place salmon on baking sheet' },
            { step: 4, instruction: 'Arrange asparagus around salmon' },
            { step: 5, instruction: 'Drizzle with lemon butter' },
            { step: 6, instruction: 'Bake for 12-15 minutes until salmon is cooked' }
          ],
          nutritionInfo: {
            calories: '520',
            protein: '38g',
            fat: '28g',
            carbs: '8g'
          }
        },
        {
          name: 'Spiced Paneer Tikka Masala',
          description: 'Cottage cheese cubes in a rich, creamy tomato-based sauce with Indian spices',
          price: 549,
          category: 'vegetarian',
          cookTime: '28 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Paneer (Cottage Cheese)', quantity: '200', unit: 'g' },
            { name: 'Tomato Puree', quantity: '150', unit: 'ml' },
            { name: 'Cream', quantity: '100', unit: 'ml' },
            { name: 'Onion', quantity: '2', unit: 'whole' },
            { name: 'Ginger Garlic Paste', quantity: '1', unit: 'tbsp' }
          ],
          spiceMix: 'Garam Masala blend',
          recipeSteps: [
            { step: 1, instruction: 'Cut paneer into cubes and pan-fry briefly' },
            { step: 2, instruction: 'Sauté onions and ginger-garlic paste' },
            { step: 3, instruction: 'Add tomato puree and cook for 5 minutes' },
            { step: 4, instruction: 'Add spices and simmer for 5 minutes' },
            { step: 5, instruction: 'Stir in cream and add paneer' },
            { step: 6, instruction: 'Let simmer for 3 minutes and serve with rice' }
          ],
          nutritionInfo: {
            calories: '450',
            protein: '20g',
            fat: '32g',
            carbs: '18g'
          }
        },
        {
          name: 'Vegan Buddha Bowl',
          description: 'Colorful mix of roasted chickpeas, sweet potato, kale, and tahini dressing',
          price: 429,
          category: 'vegan',
          cookTime: '20 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Chickpeas', quantity: '150', unit: 'g' },
            { name: 'Sweet Potato', quantity: '200', unit: 'g' },
            { name: 'Kale Leaves', quantity: '100', unit: 'g' },
            { name: 'Tahini', quantity: '3', unit: 'tbsp' },
            { name: 'Avocado', quantity: '1', unit: 'whole' }
          ],
          spiceMix: 'Nutritional yeast & cumin',
          recipeSteps: [
            { step: 1, instruction: 'Preheat oven to 200°C' },
            { step: 2, instruction: 'Roast chickpeas and sweet potato for 15 mins' },
            { step: 3, instruction: 'Massage kale with olive oil' },
            { step: 4, instruction: 'Prepare tahini dressing' },
            { step: 5, instruction: 'Assemble bowl with all components' },
            { step: 6, instruction: 'Drizzle with tahini dressing and serve' }
          ],
          nutritionInfo: {
            calories: '410',
            protein: '15g',
            fat: '18g',
            carbs: '48g'
          }
        },
        {
          name: 'Miso-Glazed Tofu Bowl',
          description: 'Savory miso tofu served with steamed greens and sesame rice',
          price: 529,
          category: 'vegan',
          cookTime: '24 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Tofu', quantity: '250', unit: 'g' },
            { name: 'Miso Paste', quantity: '2', unit: 'tbsp' },
            { name: 'Rice', quantity: '200', unit: 'g' },
            { name: 'Spinach', quantity: '100', unit: 'g' },
            { name: 'Sesame Seeds', quantity: '1', unit: 'tbsp' }
          ],
          spiceMix: 'Sesame ginger blend',
          recipeSteps: [
            { step: 1, instruction: 'Press and cube the tofu.' },
            { step: 2, instruction: 'Brush tofu with miso glaze and bake.' },
            { step: 3, instruction: 'Steam rice and greens, then assemble.' }
          ],
          nutritionInfo: {
            calories: '360',
            protein: '18g',
            fat: '14g',
            carbs: '40g'
          }
        },
        {
          name: 'Herb-Crusted Chicken Wrap',
          description: 'Tender herb-marinated chicken with crisp greens in a warm wrap',
          price: 559,
          category: 'non-vegetarian',
          cookTime: '22 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Chicken Breast', quantity: '250', unit: 'g' },
            { name: 'Wraps', quantity: '2', unit: 'pcs' },
            { name: 'Lettuce', quantity: '80', unit: 'g' },
            { name: 'Tomato', quantity: '1', unit: 'whole' },
            { name: 'Greek Yogurt', quantity: '50', unit: 'g' }
          ],
          spiceMix: 'Herb and garlic blend',
          recipeSteps: [
            { step: 1, instruction: 'Season chicken and grill until golden.' },
            { step: 2, instruction: 'Warm wraps and layer with greens.' },
            { step: 3, instruction: 'Add chicken, sauce, and roll tightly.' }
          ],
          nutritionInfo: {
            calories: '520',
            protein: '32g',
            fat: '18g',
            carbs: '44g'
          }
        },
        {
          name: 'Caprese Pesto Quinoa Salad',
          description: 'Bright cherry tomatoes, mozzarella, and basil tossed with quinoa and pesto dressing',
          price: 489,
          category: 'vegetarian',
          cookTime: '18 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Quinoa', quantity: '150', unit: 'g' },
            { name: 'Cherry Tomatoes', quantity: '120', unit: 'g' },
            { name: 'Mozzarella', quantity: '100', unit: 'g' },
            { name: 'Basil', quantity: '15', unit: 'g' },
            { name: 'Pesto', quantity: '3', unit: 'tbsp' }
          ],
          spiceMix: 'Italian basil blend',
          recipeSteps: [
            { step: 1, instruction: 'Cook quinoa and let cool slightly.' },
            { step: 2, instruction: 'Slice tomatoes and mozzarella.' },
            { step: 3, instruction: 'Mix quinoa with pesto and olive oil.' },
            { step: 4, instruction: 'Toss together with tomatoes and basil.' },
            { step: 5, instruction: 'Season with salt and pepper.' }
          ],
          nutritionInfo: {
            calories: '430',
            protein: '16g',
            fat: '22g',
            carbs: '44g'
          }
        },
        {
          name: 'Spinach & Ricotta Stuffed Shells',
          description: 'Creamy ricotta and spinach stuffed pasta shells baked in tomato sauce',
          price: 529,
          category: 'vegetarian',
          cookTime: '30 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Pasta Shells', quantity: '12', unit: 'pcs' },
            { name: 'Ricotta Cheese', quantity: '150', unit: 'g' },
            { name: 'Spinach', quantity: '120', unit: 'g' },
            { name: 'Tomato Sauce', quantity: '200', unit: 'ml' },
            { name: 'Mozzarella', quantity: '80', unit: 'g' }
          ],
          spiceMix: 'Italian herbs',
          recipeSteps: [
            { step: 1, instruction: 'Cook shells until al dente.' },
            { step: 2, instruction: 'Mix ricotta, spinach, and seasoning.' },
            { step: 3, instruction: 'Stuff shells and place in baking dish.' },
            { step: 4, instruction: 'Top with tomato sauce and cheese.' },
            { step: 5, instruction: 'Bake for 15 minutes until golden.' }
          ],
          nutritionInfo: {
            calories: '520',
            protein: '18g',
            fat: '24g',
            carbs: '46g'
          }
        },
        {
          name: 'Sweet Potato & Black Bean Tacos',
          description: 'Spiced sweet potato and black beans tucked into warm tortillas with avocado',
          price: 479,
          category: 'vegetarian',
          cookTime: '25 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Sweet Potato', quantity: '250', unit: 'g' },
            { name: 'Black Beans', quantity: '150', unit: 'g' },
            { name: 'Tortillas', quantity: '4', unit: 'pcs' },
            { name: 'Avocado', quantity: '1', unit: 'whole' },
            { name: 'Cilantro', quantity: '10', unit: 'g' }
          ],
          spiceMix: 'Smoked chili blend',
          recipeSteps: [
            { step: 1, instruction: 'Roast cubed sweet potato with spices.' },
            { step: 2, instruction: 'Warm black beans and season.' },
            { step: 3, instruction: 'Assemble tacos with sweet potato, beans, and avocado.' },
            { step: 4, instruction: 'Garnish with cilantro and lime.' }
          ],
          nutritionInfo: {
            calories: '460',
            protein: '12g',
            fat: '16g',
            carbs: '62g'
          }
        },
        {
          name: 'Mushroom & Pea Risotto',
          description: 'Creamy Arborio rice cooked with wild mushrooms and garden peas',
          price: 499,
          category: 'vegetarian',
          cookTime: '28 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Arborio Rice', quantity: '180', unit: 'g' },
            { name: 'Mixed Mushrooms', quantity: '150', unit: 'g' },
            { name: 'Peas', quantity: '100', unit: 'g' },
            { name: 'Vegetable Stock', quantity: '500', unit: 'ml' },
            { name: 'Parmesan', quantity: '40', unit: 'g' }
          ],
          spiceMix: 'Thyme and black pepper',
          recipeSteps: [
            { step: 1, instruction: 'Sauté mushrooms until golden.' },
            { step: 2, instruction: 'Add rice and toast for 1 minute.' },
            { step: 3, instruction: 'Gradually add stock while stirring.' },
            { step: 4, instruction: 'Fold in peas and cheese at the end.' },
            { step: 5, instruction: 'Season and serve warm.' }
          ],
          nutritionInfo: {
            calories: '520',
            protein: '14g',
            fat: '20g',
            carbs: '60g'
          }
        },
        {
          name: 'Lentil Shepherd\'s Pie',
          description: 'Hearty lentil filling topped with creamy mashed potatoes',
          price: 529,
          category: 'vegetarian',
          cookTime: '35 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Green Lentils', quantity: '150', unit: 'g' },
            { name: 'Potatoes', quantity: '250', unit: 'g' },
            { name: 'Carrots', quantity: '100', unit: 'g' },
            { name: 'Peas', quantity: '80', unit: 'g' },
            { name: 'Vegetable Stock', quantity: '200', unit: 'ml' }
          ],
          spiceMix: 'Smoked paprika and thyme',
          recipeSteps: [
            { step: 1, instruction: 'Cook lentils with stock and vegetables.' },
            { step: 2, instruction: 'Mash potatoes with butter and milk.' },
            { step: 3, instruction: 'Layer lentil filling in baking dish.' },
            { step: 4, instruction: 'Top with mashed potato.' },
            { step: 5, instruction: 'Bake until golden brown.' }
          ],
          nutritionInfo: {
            calories: '490',
            protein: '18g',
            fat: '16g',
            carbs: '65g'
          }
        },
        {
          name: 'Shrimp Scampi Linguine',
          description: 'Garlicky shrimp tossed with linguine and fresh parsley',
          price: 729,
          category: 'non-vegetarian',
          cookTime: '20 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Shrimp', quantity: '220', unit: 'g' },
            { name: 'Linguine', quantity: '200', unit: 'g' },
            { name: 'Garlic', quantity: '4', unit: 'cloves' },
            { name: 'Butter', quantity: '40', unit: 'g' },
            { name: 'Parsley', quantity: '10', unit: 'g' }
          ],
          spiceMix: 'Lemon pepper blend',
          recipeSteps: [
            { step: 1, instruction: 'Cook linguine until al dente.' },
            { step: 2, instruction: 'Sauté garlic in butter.' },
            { step: 3, instruction: 'Add shrimp and cook through.' },
            { step: 4, instruction: 'Combine shrimp with pasta and parsley.' },
            { step: 5, instruction: 'Finish with lemon juice and serve.' }
          ],
          nutritionInfo: {
            calories: '640',
            protein: '30g',
            fat: '22g',
            carbs: '72g'
          }
        },
        {
          name: 'Beef Teriyaki Stir-Fry',
          description: 'Tender strips of beef tossed with greens and teriyaki glaze',
          price: 669,
          category: 'non-vegetarian',
          cookTime: '22 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Beef Strips', quantity: '250', unit: 'g' },
            { name: 'Broccoli', quantity: '150', unit: 'g' },
            { name: 'Snap Peas', quantity: '100', unit: 'g' },
            { name: 'Teriyaki Sauce', quantity: '4', unit: 'tbsp' },
            { name: 'Rice', quantity: '180', unit: 'g' }
          ],
          spiceMix: 'Ginger garlic teriyaki',
          recipeSteps: [
            { step: 1, instruction: 'Stir-fry beef strips until browned.' },
            { step: 2, instruction: 'Add vegetables and cook briefly.' },
            { step: 3, instruction: 'Pour teriyaki sauce and toss.' },
            { step: 4, instruction: 'Serve over steamed rice.' }
          ],
          nutritionInfo: {
            calories: '690',
            protein: '38g',
            fat: '24g',
            carbs: '70g'
          }
        },
        {
          name: 'Lemon Herb Chicken Salad',
          description: 'Grilled chicken with crisp greens, citrus, and a light herb dressing',
          price: 519,
          category: 'non-vegetarian',
          cookTime: '20 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Chicken Breast', quantity: '220', unit: 'g' },
            { name: 'Mixed Greens', quantity: '120', unit: 'g' },
            { name: 'Lemon', quantity: '1', unit: 'whole' },
            { name: 'Cherry Tomatoes', quantity: '100', unit: 'g' },
            { name: 'Olive Oil', quantity: '2', unit: 'tbsp' }
          ],
          spiceMix: 'Herb lemon blend',
          recipeSteps: [
            { step: 1, instruction: 'Grill seasoned chicken until cooked.' },
            { step: 2, instruction: 'Toss greens with lemon dressing.' },
            { step: 3, instruction: 'Slice chicken and place on salad.' },
            { step: 4, instruction: 'Garnish with tomatoes and serve.' }
          ],
          nutritionInfo: {
            calories: '380',
            protein: '34g',
            fat: '18g',
            carbs: '14g'
          }
        },
        {
          name: 'Pork Belly Bao Buns',
          description: 'Soft steamed buns filled with tender pork belly and crunchy pickles',
          price: 699,
          category: 'non-vegetarian',
          cookTime: '30 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Pork Belly', quantity: '220', unit: 'g' },
            { name: 'Bao Buns', quantity: '4', unit: 'pcs' },
            { name: 'Cucumber', quantity: '80', unit: 'g' },
            { name: 'Pickled Onions', quantity: '50', unit: 'g' },
            { name: 'Hoison Sauce', quantity: '2', unit: 'tbsp' }
          ],
          spiceMix: 'Five-spice rub',
          recipeSteps: [
            { step: 1, instruction: 'Roast pork belly with five-spice rub.' },
            { step: 2, instruction: 'Steam bao buns until soft.' },
            { step: 3, instruction: 'Slice pork and fill buns.' },
            { step: 4, instruction: 'Add pickles and drizzle with sauce.' }
          ],
          nutritionInfo: {
            calories: '720',
            protein: '28g',
            fat: '42g',
            carbs: '58g'
          }
        },
        {
          name: 'Lamb Kofta Rice Bowl',
          description: 'Seasoned lamb kofta with spiced rice, cucumber, and mint yogurt',
          price: 689,
          category: 'non-vegetarian',
          cookTime: '28 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Ground Lamb', quantity: '250', unit: 'g' },
            { name: 'Basmati Rice', quantity: '180', unit: 'g' },
            { name: 'Cucumber', quantity: '80', unit: 'g' },
            { name: 'Mint', quantity: '10', unit: 'g' },
            { name: 'Greek Yogurt', quantity: '80', unit: 'g' }
          ],
          spiceMix: 'Cumin coriander blend',
          recipeSteps: [
            { step: 1, instruction: 'Mix lamb with spices and form kofta.' },
            { step: 2, instruction: 'Cook kofta until browned.' },
            { step: 3, instruction: 'Cook rice with light seasoning.' },
            { step: 4, instruction: 'Serve kofta over rice with cucumber and yogurt.' }
          ],
          nutritionInfo: {
            calories: '700',
            protein: '36g',
            fat: '38g',
            carbs: '52g'
          }
        },
        {
          name: 'Chickpea Shawarma Bowl',
          description: 'Warm chickpeas with Middle Eastern spices, hummus, and fresh salad',
          price: 459,
          category: 'vegan',
          cookTime: '22 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Chickpeas', quantity: '180', unit: 'g' },
            { name: 'Hummus', quantity: '100', unit: 'g' },
            { name: 'Pita Bread', quantity: '2', unit: 'pcs' },
            { name: 'Tomato', quantity: '1', unit: 'whole' },
            { name: 'Cucumber', quantity: '80', unit: 'g' }
          ],
          spiceMix: 'Shawarma spice mix',
          recipeSteps: [
            { step: 1, instruction: 'Roast chickpeas with shawarma spices.' },
            { step: 2, instruction: 'Prepare salad with tomato and cucumber.' },
            { step: 3, instruction: 'Arrange bowl with hummus, chickpeas, and salad.' },
            { step: 4, instruction: 'Serve with warm pita.' }
          ],
          nutritionInfo: {
            calories: '420',
            protein: '18g',
            fat: '14g',
            carbs: '52g'
          }
        },
        {
          name: 'Coconut Curry Lentil Stew',
          description: 'Creamy red lentil stew simmered in coconut curry with spinach',
          price: 439,
          category: 'vegan',
          cookTime: '26 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Red Lentils', quantity: '150', unit: 'g' },
            { name: 'Coconut Milk', quantity: '200', unit: 'ml' },
            { name: 'Spinach', quantity: '100', unit: 'g' },
            { name: 'Curry Powder', quantity: '2', unit: 'tbsp' },
            { name: 'Onion', quantity: '1', unit: 'whole' }
          ],
          spiceMix: 'Coconut curry blend',
          recipeSteps: [
            { step: 1, instruction: 'Sauté onion and curry powder.' },
            { step: 2, instruction: 'Add lentils and coconut milk.' },
            { step: 3, instruction: 'Simmer until lentils are tender.' },
            { step: 4, instruction: 'Stir in spinach before serving.' }
          ],
          nutritionInfo: {
            calories: '390',
            protein: '16g',
            fat: '18g',
            carbs: '42g'
          }
        },
        {
          name: 'Cauliflower Tacos',
          description: 'Crispy roasted cauliflower with avocado crema and cabbage slaw',
          price: 459,
          category: 'vegan',
          cookTime: '24 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Cauliflower', quantity: '250', unit: 'g' },
            { name: 'Tortillas', quantity: '4', unit: 'pcs' },
            { name: 'Red Cabbage', quantity: '100', unit: 'g' },
            { name: 'Avocado', quantity: '1', unit: 'whole' },
            { name: 'Lime', quantity: '1', unit: 'whole' }
          ],
          spiceMix: 'Smoky chipotle blend',
          recipeSteps: [
            { step: 1, instruction: 'Roast cauliflower with smoky spices.' },
            { step: 2, instruction: 'Prepare cabbage slaw.' },
            { step: 3, instruction: 'Make avocado crema with lime.' },
            { step: 4, instruction: 'Assemble tacos and serve.' }
          ],
          nutritionInfo: {
            calories: '410',
            protein: '10g',
            fat: '18g',
            carbs: '54g'
          }
        },
        {
          name: 'Black Bean & Avocado Burrito',
          description: 'Hearty black bean burrito filled with avocado, rice, and salsa',
          price: 489,
          category: 'vegan',
          cookTime: '22 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Black Beans', quantity: '180', unit: 'g' },
            { name: 'Rice', quantity: '150', unit: 'g' },
            { name: 'Tortillas', quantity: '2', unit: 'pcs' },
            { name: 'Avocado', quantity: '1', unit: 'whole' },
            { name: 'Salsa', quantity: '80', unit: 'g' }
          ],
          spiceMix: 'Cumin chipotle blend',
          recipeSteps: [
            { step: 1, instruction: 'Cook rice until fluffy.' },
            { step: 2, instruction: 'Warm black beans and season.' },
            { step: 3, instruction: 'Assemble burritos with beans, rice, and avocado.' },
            { step: 4, instruction: 'Wrap tightly and slice in half.' }
          ],
          nutritionInfo: {
            calories: '530',
            protein: '16g',
            fat: '20g',
            carbs: '62g'
          }
        },
        {
          name: 'Thai Peanut Noodle Salad',
          description: 'Cold noodle salad tossed with crunchy vegetables and spicy peanut dressing',
          price: 459,
          category: 'vegan',
          cookTime: '20 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Rice Noodles', quantity: '180', unit: 'g' },
            { name: 'Carrot', quantity: '80', unit: 'g' },
            { name: 'Cucumber', quantity: '80', unit: 'g' },
            { name: 'Peanut Butter', quantity: '3', unit: 'tbsp' },
            { name: 'Soy Sauce', quantity: '2', unit: 'tbsp' }
          ],
          spiceMix: 'Thai peanut sauce',
          recipeSteps: [
            { step: 1, instruction: 'Cook noodles and rinse with cold water.' },
            { step: 2, instruction: 'Julienne vegetables.' },
            { step: 3, instruction: 'Whisk peanut butter, soy sauce, and lime.' },
            { step: 4, instruction: 'Toss salad and serve chilled.' }
          ],
          nutritionInfo: {
            calories: '520',
            protein: '14g',
            fat: '24g',
            carbs: '58g'
          }
        },
        {
          name: 'Butter Chicken',
          description: 'Creamy tomato-based chicken curry with aromatic Indian spices',
          price: 649,
          category: 'non-vegetarian',
          cookTime: '30 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Chicken Thighs', quantity: '300', unit: 'g' },
            { name: 'Tomato Puree', quantity: '200', unit: 'ml' },
            { name: 'Cream', quantity: '100', unit: 'ml' },
            { name: 'Butter', quantity: '30', unit: 'g' },
            { name: 'Garam Masala', quantity: '2', unit: 'tsp' }
          ],
          spiceMix: 'Butter masala blend',
          recipeSteps: [
            { step: 1, instruction: 'Marinate chicken in yogurt and spices.' },
            { step: 2, instruction: 'Cook tomatoes and aromatics until soft.' },
            { step: 3, instruction: 'Add chicken and simmer in sauce.' },
            { step: 4, instruction: 'Stir in cream and finish with butter.' }
          ],
          nutritionInfo: {
            calories: '680',
            protein: '36g',
            fat: '38g',
            carbs: '28g'
          }
        },
        {
          name: 'Chole Masala',
          description: 'Spicy North Indian chickpea curry made with tangy tomato and onion gravy',
          price: 429,
          category: 'vegetarian',
          cookTime: '28 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Chickpeas', quantity: '180', unit: 'g' },
            { name: 'Onion', quantity: '1', unit: 'whole' },
            { name: 'Tomato', quantity: '2', unit: 'whole' },
            { name: 'Ginger Garlic Paste', quantity: '1', unit: 'tbsp' },
            { name: 'Chole Masala', quantity: '2', unit: 'tsp' }
          ],
          spiceMix: 'North Indian garam masala',
          recipeSteps: [
            { step: 1, instruction: 'Sauté onions until golden.' },
            { step: 2, instruction: 'Add tomato, spice mix, and simmer.' },
            { step: 3, instruction: 'Stir in boiled chickpeas and cook.' },
            { step: 4, instruction: 'Garnish with cilantro and serve with naan.' }
          ],
          nutritionInfo: {
            calories: '410',
            protein: '18g',
            fat: '14g',
            carbs: '48g'
          }
        },
        {
          name: 'Palak Paneer',
          description: 'Creamy spinach curry studded with soft paneer cubes',
          price: 519,
          category: 'vegetarian',
          cookTime: '26 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Spinach', quantity: '250', unit: 'g' },
            { name: 'Paneer', quantity: '180', unit: 'g' },
            { name: 'Onion', quantity: '1', unit: 'whole' },
            { name: 'Garlic', quantity: '3', unit: 'cloves' },
            { name: 'Cream', quantity: '50', unit: 'ml' }
          ],
          spiceMix: 'Kasuri methi and garam masala',
          recipeSteps: [
            { step: 1, instruction: 'Blanch spinach and blend into a puree.' },
            { step: 2, instruction: 'Sauté onion, garlic, and spices.' },
            { step: 3, instruction: 'Add spinach puree and simmer.' },
            { step: 4, instruction: 'Toss in paneer cubes and add cream.' }
          ],
          nutritionInfo: {
            calories: '520',
            protein: '22g',
            fat: '28g',
            carbs: '26g'
          }
        },
        {
          name: 'Chicken Biryani',
          description: 'Aromatic basmati rice layered with spiced chicken and fried onions',
          price: 699,
          category: 'non-vegetarian',
          cookTime: '40 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Basmati Rice', quantity: '180', unit: 'g' },
            { name: 'Chicken Pieces', quantity: '300', unit: 'g' },
            { name: 'Onion', quantity: '1', unit: 'whole' },
            { name: 'Yogurt', quantity: '80', unit: 'g' },
            { name: 'Biryani Masala', quantity: '2', unit: 'tbsp' }
          ],
          spiceMix: 'Biryani masala blend',
          recipeSteps: [
            { step: 1, instruction: 'Marinate chicken with yogurt and spices.' },
            { step: 2, instruction: 'Parboil rice with whole spices.' },
            { step: 3, instruction: 'Layer chicken and rice, cook on low heat.' },
            { step: 4, instruction: 'Top with fried onions and serve.' }
          ],
          nutritionInfo: {
            calories: '720',
            protein: '35g',
            fat: '26g',
            carbs: '70g'
          }
        },
        {
          name: 'Fish Curry',
          description: 'Tangy coastal fish curry simmered in coconut and tamarind',
          price: 629,
          category: 'non-vegetarian',
          cookTime: '25 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Fish Fillets', quantity: '250', unit: 'g' },
            { name: 'Coconut Milk', quantity: '180', unit: 'ml' },
            { name: 'Tamarind Paste', quantity: '1', unit: 'tbsp' },
            { name: 'Curry Leaves', quantity: '8', unit: 'pcs' },
            { name: 'Mustard Seeds', quantity: '1', unit: 'tsp' }
          ],
          spiceMix: 'South Indian curry powder',
          recipeSteps: [
            { step: 1, instruction: 'Temper mustard seeds and curry leaves.' },
            { step: 2, instruction: 'Add onions, tomatoes, and spices.' },
            { step: 3, instruction: 'Pour coconut milk and simmer.' },
            { step: 4, instruction: 'Add fish and cook gently until done.' }
          ],
          nutritionInfo: {
            calories: '540',
            protein: '32g',
            fat: '28g',
            carbs: '18g'
          }
        },
        {
          name: 'Tandoori Cauliflower',
          description: 'Smoky roasted cauliflower florets marinated in tandoori spices',
          price: 469,
          category: 'vegan',
          cookTime: '25 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Cauliflower', quantity: '300', unit: 'g' },
            { name: 'Vegan Yogurt', quantity: '100', unit: 'g' },
            { name: 'Tandoori Masala', quantity: '2', unit: 'tbsp' },
            { name: 'Lemon', quantity: '1', unit: 'whole' },
            { name: 'Garlic Paste', quantity: '1', unit: 'tsp' }
          ],
          spiceMix: 'Tandoori spice mix',
          recipeSteps: [
            { step: 1, instruction: 'Marinate cauliflower with spices and yogurt.' },
            { step: 2, instruction: 'Roast or grill until charred.' },
            { step: 3, instruction: 'Squeeze lemon and serve warm.' }
          ],
          nutritionInfo: {
            calories: '330',
            protein: '10g',
            fat: '14g',
            carbs: '40g'
          }
        },
        {
          name: 'Masala Dosa Wrap',
          description: 'Crispy dosa filled with spiced potato and served with coconut chutney',
          price: 439,
          category: 'vegetarian',
          cookTime: '30 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Dosa Batter', quantity: '250', unit: 'g' },
            { name: 'Potato', quantity: '200', unit: 'g' },
            { name: 'Mustard Seeds', quantity: '1', unit: 'tsp' },
            { name: 'Curry Leaves', quantity: '8', unit: 'pcs' },
            { name: 'Coconut', quantity: '50', unit: 'g' }
          ],
          spiceMix: 'South Indian dosa masala',
          recipeSteps: [
            { step: 1, instruction: 'Cook spiced potato filling with mustard seeds and curry leaves.' },
            { step: 2, instruction: 'Make dosa on a hot pan until crispy.' },
            { step: 3, instruction: 'Fill dosa with potato mixture and fold.' },
            { step: 4, instruction: 'Serve with coconut chutney.' }
          ],
          nutritionInfo: {
            calories: '460',
            protein: '12g',
            fat: '18g',
            carbs: '58g'
          }
        },
        {
          name: 'Rogan Josh',
          description: 'Rich Kashmiri lamb curry simmered in aromatic spices',
          price: 699,
          category: 'non-vegetarian',
          cookTime: '35 mins',
          difficulty: 'medium',
          serves: 2,
          ingredients: [
            { name: 'Lamb', quantity: '300', unit: 'g' },
            { name: 'Yogurt', quantity: '80', unit: 'g' },
            { name: 'Onion', quantity: '1', unit: 'whole' },
            { name: 'Kashmiri Red Chili', quantity: '1', unit: 'tbsp' },
            { name: 'Garlic Ginger Paste', quantity: '1', unit: 'tbsp' }
          ],
          spiceMix: 'Kashmiri garam masala',
          recipeSteps: [
            { step: 1, instruction: 'Brown lamb with onions and spices.' },
            { step: 2, instruction: 'Add yogurt and simmer gently.' },
            { step: 3, instruction: 'Cook until lamb is tender and sauce is thick.' }
          ],
          nutritionInfo: {
            calories: '720',
            protein: '38g',
            fat: '48g',
            carbs: '22g'
          }
        },
        {
          name: 'Rajma Masala',
          description: 'Classic red kidney beans curry simmered in a fragrant tomato-spice gravy',
          price: 429,
          category: 'vegetarian',
          cookTime: '30 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Rajma (Kidney Beans)', quantity: '180', unit: 'g' },
            { name: 'Tomato', quantity: '2', unit: 'whole' },
            { name: 'Onion', quantity: '1', unit: 'whole' },
            { name: 'Ginger Garlic Paste', quantity: '1', unit: 'tbsp' },
            { name: 'Red Chili Powder', quantity: '1', unit: 'tsp' }
          ],
          spiceMix: 'Rajma spice blend',
          recipeSteps: [
            { step: 1, instruction: 'Sauté onion and tomato with spices.' },
            { step: 2, instruction: 'Add cooked rajma and simmer until thick.' },
            { step: 3, instruction: 'Finish with fresh cilantro.' }
          ],
          nutritionInfo: {
            calories: '430',
            protein: '16g',
            fat: '10g',
            carbs: '68g'
          }
        },
        {
          name: 'Daal Tadka',
          description: 'Yellow lentils tempered with garlic, cumin, and chili for a warm Indian meal',
          price: 389,
          category: 'vegan',
          cookTime: '22 mins',
          difficulty: 'easy',
          serves: 2,
          ingredients: [
            { name: 'Yellow Lentils', quantity: '180', unit: 'g' },
            { name: 'Garlic', quantity: '3', unit: 'cloves' },
            { name: 'Cumin Seeds', quantity: '1', unit: 'tsp' },
            { name: 'Red Chili', quantity: '1', unit: 'whole' },
            { name: 'Ghee', quantity: '15', unit: 'g' }
          ],
          spiceMix: 'Indian tadka spices',
          recipeSteps: [
            { step: 1, instruction: 'Cook lentils until soft.' },
            { step: 2, instruction: 'Temper garlic, cumin, and chili in ghee.' },
            { step: 3, instruction: 'Pour tadka over daal and simmer.' }
          ],
          nutritionInfo: {
            calories: '360',
            protein: '18g',
            fat: '12g',
            carbs: '42g'
          }
        }
      ];

      await Product.insertMany(sampleProducts);
      console.log('✅ Sample data seeded successfully!');
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║  🍱 Ready-to-Cook Meal Kit Website        ║
║  Server running on: http://localhost:${PORT}     ║
╚════════════════════════════════════════════╝
  `);
});
