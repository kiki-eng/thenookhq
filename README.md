# Software Developer Bootcamp Website

A modern, responsive website for an online Software Developer Bootcamp based in Nigeria. Students can enroll, pay via Paystack, and receive confirmation emails.

## 🏗️ Project Structure

```
BootCamp_website/
├── frontend/           # Static website files
│   ├── index.html     # Main landing page
│   ├── style.css      # Styles and responsive design
│   └── script.js      # Frontend JavaScript
├── backend/            # Node.js backend API
│   ├── server.js      # Express server
│   ├── package.json   # Dependencies
│   ├── models/        # Database models
│   ├── routes/        # API routes
│   └── services/      # Email service
└── README.md          # This file
```

## 🚀 Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Responsive design with Flexbox & Grid
- **Vanilla JavaScript** - Interactivity and form handling
- **Font Awesome** - Icons
- **Google Fonts** - Typography (Poppins)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **SendGrid** - Email service
- **Mongoose** - MongoDB ODM

## 📋 Features

- ✅ Responsive design (mobile-first)
- ✅ Enrollment form with validation
- ✅ Paystack payment integration
- ✅ Automatic email confirmations
- ✅ Student enrollment tracking
- ✅ Admin dashboard for enrollments
- ✅ FAQ section with toggles
- ✅ Contact information

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- SendGrid account
- Paystack account

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file based on `env.example`:
```bash
cp env.example .env
```

Update the `.env` file with your credentials:
```env
MONGODB_URI=mongodb://localhost:27017/bootcamp
SENDGRID_API_KEY=your_sendgrid_api_key
FROM_EMAIL=hello@yourbootcamp.com
PAYSTACK_SECRET_KEY=your_paystack_secret_key
```

### 2. Frontend Setup

The frontend is static HTML/CSS/JS - no build process needed.

### 3. Run Locally

```bash
# Backend (from backend folder)
npm run dev

# Frontend - open index.html in browser
# Or serve with a simple HTTP server
python -m http.server 8000
```

## 🌐 Deployment

### Frontend (Static Hosting)
- **Netlify** (Recommended)
- **Vercel**
- **GitHub Pages**
- **Firebase Hosting**

### Backend (Heroku)
1. Create Heroku app
2. Add MongoDB Atlas addon
3. Set environment variables
4. Deploy from Git

```bash
# Heroku deployment
heroku create your-bootcamp-backend
heroku addons:create mongolab:sandbox
heroku config:set SENDGRID_API_KEY=your_key
heroku config:set FROM_EMAIL=hello@yourbootcamp.com
git push heroku main
```

## 🔧 Configuration

### Paystack Webhook
Set your webhook URL in Paystack dashboard:
```
https://your-backend.herokuapp.com/api/enrollments/webhook
```

### SendGrid Setup
1. Create SendGrid account
2. Verify sender email
3. Generate API key
4. Add to environment variables

### MongoDB Atlas (Cloud)
1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Add to MONGODB_URI

## 📱 API Endpoints

- `POST /api/enrollments` - Create new enrollment
- `GET /api/enrollments` - List all enrollments (admin)
- `POST /api/enrollments/webhook` - Paystack payment webhook
- `GET /api/enrollments/stats` - Enrollment statistics

## 🎨 Customization

### Colors
Update CSS variables in `style.css`:
```css
:root {
  --navy: #0a2342;
  --blue: #1877f2;
  --accent: #1877f2;
}
```

### Content
- Update contact information in `index.html`
- Modify email template in `backend/services/emailService.js`
- Change pricing in `backend/models/Enrollment.js`

## 🔒 Security

- CORS enabled for frontend-backend communication
- Helmet.js for security headers
- Environment variables for sensitive data
- Input validation on both frontend and backend

## 📊 Monitoring

- Check Heroku logs: `heroku logs --tail`
- Monitor MongoDB Atlas dashboard
- SendGrid email delivery reports
- Paystack transaction dashboard

## 🆘 Troubleshooting

### Common Issues
1. **MongoDB connection failed** - Check connection string
2. **SendGrid emails not sending** - Verify API key and sender email
3. **Paystack webhook not working** - Check webhook URL and secret key
4. **CORS errors** - Ensure backend URL is correct in frontend

### Support
- Check console logs in browser
- Monitor backend server logs
- Verify environment variables
- Test API endpoints with Postman

## 📈 Future Enhancements

- [ ] User authentication system
- [ ] Course content management
- [ ] Student progress tracking
- [ ] Payment installment handling
- [ ] SMS notifications
- [ ] Admin dashboard UI
- [ ] Analytics and reporting

## 📄 License

MIT License - feel free to use and modify for your bootcamp!






