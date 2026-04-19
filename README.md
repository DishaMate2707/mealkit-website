# 🍱 Ready-to-Cook Meal Kit Website

A beautiful, full-stack meal kit delivery platform built with Node.js, Express, MongoDB, and vanilla JavaScript. Features user authentication, product browsing, shopping cart, and order management.

## ✨ Features

- ✅ **User Authentication** - Sign up and login with bcrypt password hashing
- ✅ **Browse Meal Kits** - View detailed meal cards with images, pricing, and recipes
- ✅ **Filter by Category** - Vegetarian, Non-Vegetarian, and Vegan options
- ✅ **View Recipes** - Modal popups with ingredients, cooking steps, and nutrition info
- ✅ **Shopping Cart** - Add/remove items with quantity control (localStorage)
- ✅ **Checkout** - Delivery address entry and order placement
- ✅ **Order History** - View all placed orders with status tracking
- ✅ **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- ✅ **Modern UI** - Soft colors (green, beige), smooth animations, and clean typography

## 🎨 Design Highlights

- **Color Scheme**: Light green (#85a572), Beige (#f5f1e8), White
- **Card-Based Layout**: Beautiful meal kit cards with hover effects
- **Smooth Animations**: Fade-in, slide-in, and floating effects
- **Professional Typography**: Clean, readable fonts across all pages
- **Responsive Grid**: Auto-adjusting layouts for all screen sizes

## 📁 Project Structure

```
meal-kit-website/
├── models/
│   ├── User.js           # User schema with authentication
│   ├── Product.js        # Meal kit product schema
│   └── Order.js          # Order schema
├── routes/
│   ├── auth.js           # Authentication routes (login, signup)
│   ├── products.js       # Product endpoints
│   └── orders.js         # Order endpoints
├── views/
│   ├── index.html        # Homepage
│   ├── cart.html         # Shopping cart
│   ├── orders.html       # Order history
│   └── auth.html         # Login/Signup
├── public/
│   ├── css/
│   │   └── style.css     # Main stylesheet (850+ lines)
│   └── js/
│       ├── main.js       # Homepage logic
│       ├── cart.js       # Cart functionality
│       ├── orders.js     # Orders page logic
│       └── auth.js       # Authentication logic
├── server.js             # Express server & MongoDB connection
├── package.json          # Dependencies
├── .env.example          # Environment variables template
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **MongoDB Atlas Account** - [Free tier available](https://www.mongodb.com/cloud/atlas)
- **MongoDB Compass** (optional, for database visualization)
- **Git** (optional)

### Step 1: Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd "Meal Kit Website"

# OR manually download and extract the ZIP file
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- express (web framework)
- mongoose (MongoDB ODM)
- bcryptjs (password hashing)
- express-session (session management)
- cors (cross-origin requests)
- dotenv (environment variables)

### Step 3: Set Up MongoDB Atlas

#### 3.1 Create a MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Sign Up" and create a free account
3. Verify your email

#### 3.2 Create a Cluster

1. Click "Create" to build your first cluster
2. Choose the **FREE M0 Sandbox** tier
3. Select **AWS** as provider and choose a region (e.g., ap-south-1 for India)
4. Click "Create Cluster" (takes 5-10 minutes)

#### 3.3 Set Up Database User

1. In the left sidebar, go to **Database Access**
2. Click **Add New Database User**
3. Enter:
   - **Username**: `mealkit`
   - **Password**: `MealKit@2024` (save this securely!)
   - **Built-in Role**: `Atlas admin`
4. Click **Add User**

#### 3.4 Configure Network Access

1. In the left sidebar, go to **Network Access**
2. Click **Add IP Address**
3. Select **Allow Access from Anywhere** (for development only!)
4. Click **Confirm**

#### 3.5 Get Your Connection String

1. Go back to **Clusters**
2. Click **Connect** on your cluster
3. Choose **Connect your application**
4. Select **Node.js** and copy the connection string
5. The URL will look like: 
```
mongodb+srv://mealkit:MealKit@2024@cluster0.xxxxx.mongodb.net/meal-kit?retryWrites=true&w=majority
```

### Step 4: Configure Environment Variables

1. Create a `.env` file in the project root (copy from `.env.example`)
2. Add your MongoDB connection string:

```
MONGODB_URI=mongodb+srv://mealkit:MealKit@2024@cluster0.xxxxx.mongodb.net/meal-kit?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
SESSION_SECRET=your_secret_key_here_make_it_long_and_random
```

**Security Tips:**
- Never commit `.env` to git
- Use strong, unique passwords
- Change SESSION_SECRET to something random (e.g., generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

### Step 5: Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# OR Production mode
npm start
```

Expected output:
```
╔════════════════════════════════════════════╗
║  🍱 Ready-to-Cook Meal Kit Website        ║
║  Server running on: http://localhost:5000 ║
╚════════════════════════════════════════════╝

✅ MongoDB connected successfully
📦 Seeding sample meal kits...
✅ Sample data seeded successfully!
```

### Step 6: Open in Browser

Visit: **http://localhost:5000**

## 📝 Usage

### 1. Browse Meals (Homepage)

- Scroll through the "Our Meal Kits" section
- Use filter buttons to sort by category
- Click "View Recipe" to see detailed preparation steps
- Check ingredients and nutrition info in the modal

### 2. Add to Cart

- Click "🛒 Add Kit" button on any meal
- Cart count updates in the navbar
- Items saved to localStorage

### 3. View Cart

- Click "Cart" in the navbar
- Adjust quantities or remove items
- See order summary with taxes and delivery

### 4. Create Account & Checkout

- Click "Login" or "Sign Up" in navbar
- New users: Create account with username, email, password
- Existing users: Just log in
- Go back to cart
- Enter delivery address
- Click "Proceed to Checkout"

### 5. Track Orders

- Click "Orders" in the navbar (must be logged in)
- See all your placed orders
- View order status, items, and total amount

## 🧪 Test Account (Optional)

After first run, create a test account:

- **Username**: testuser
- **Email**: test@mealkit.com
- **Password**: Test@123

Or sign up with any new credentials.

## 📊 Sample Data

The application auto-seeds 6 meal kits on first run:

1. **Garlic Butter Pasta Primavera** - ₹499 (Vegetarian, 20 mins)
2. **Thai Green Chicken Curry** - ₹599 (Non-Veg, 25 mins)
3. **Mediterranean Quinoa Bowl** - ₹449 (Vegetarian, 22 mins)
4. **Grilled Salmon with Asparagus** - ₹749 (Non-Veg, 18 mins)
5. **Spiced Paneer Tikka Masala** - ₹549 (Vegetarian, 28 mins)
6. **Vegan Buddha Bowl** - ₹429 (Vegan, 20 mins)

All data is stored in MongoDB Atlas.

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all meal kits (supports `?category=vegetarian` filter)
- `GET /api/products/:id` - Get specific meal kit
- `POST /api/products` - Add new meal kit (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/user/orders` - Get user's orders
- `GET /api/orders/:id` - Get specific order

## 🛠 Customization

### Add More Meals

Edit `server.js` and add to the `sampleProducts` array:

```javascript
{
  name: 'Your Meal Name',
  description: 'Description here',
  price: 599,
  category: 'vegetarian', // 'non-vegetarian', 'vegan'
  cookTime: '25 mins',
  difficulty: 'easy', // 'medium', 'hard'
  ingredients: [
    { name: 'Ingredient 1', quantity: '200', unit: 'g' },
    // ... more ingredients
  ],
  // ... other fields
}
```

### Change Colors

Edit `public/css/style.css` root variables:

```css
:root {
  --primary-green: #85a572;  /* Main brand color */
  --light-green: #d4e8d5;    /* Accent color */
  --beige: #f5f1e8;          /* Background */
  /* ... more colors */
}
```

### Modify Pricing

Update prices directly in MongoDB Compass or through the API

## 🐛 Troubleshooting

### "MongoDB connection error"

- ❌ Check MONGODB_URI in `.env`
- ❌ Verify MongoDB Atlas username/password
- ❌ Ensure IP address is whitelisted in Network Access
- ✅ Test connection: Ping your cluster in Atlas dashboard

### "Cannot find module 'express'"

```bash
npm install
```

### "Port 5000 already in use"

```bash
# Change PORT in .env to 5001, 5002, etc.
# OR kill process using port 5000:

# Windows PowerShell:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>
```

### Cart/Orders not showing

- Open browser DevTools (F12)
- Check if localhost CORS is working
- Clear browser localStorage: `localStorage.clear()` in console

## 📱 Responsive Features

The website is fully responsive:

- **Desktop** (1200px+): 4-column grid, full navigation
- **Tablet** (768px - 1199px): 2-3 column grid, compact menu
- **Mobile** (< 768px): 1-column layout, hamburger menu

Test on different devices using DevTools Ctrl+Shift+M

## 🔐 Security Notes

This is a **learning project**. For production, add:

- ✅ JWT tokens instead of sessions
- ✅ Environment-specific CORS origins
- ✅ Input validation/sanitization (currently basic)
- ✅ HTTPS enforcement
- ✅ Rate limiting on API endpoints
- ✅ Payment gateway integration (Stripe, Razorpay)
- ✅ Email verification for signups
- ✅ Admin dashboard with validation

## 📚 Technologies Used

**Frontend:**
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (No frameworks)

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose ODM
- Bcryptjs (Password hashing)
- Express-session (Session management)

**Database:**
- MongoDB Atlas (Cloud)
- MongoDB Compass (Visualization)

## 📄 License

Open source - Feel free to use for learning and projects!

## 🤝 Support

- Check logs in terminal for error details
- Review browser console (F12 → Console tab)
- Check `.env` configuration
- Verify MongoDB Atlas connection

## 🎯 Next Steps?

- Add payment gateway (Razorpay/Stripe)
- Implement admin dashboard
- Add email notifications
- Create mobile app
- Add user reviews/ratings
- Implement "refer a friend" program
- Add subscription plans
- Expand to real delivery API

---

**Happy Cooking! 🍳🍱**

Made with ❤️ for meal kit lovers
