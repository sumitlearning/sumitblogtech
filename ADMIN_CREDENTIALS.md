# Admin Login Instructions

## Creating Your Admin Account

The Sumit TechBlog uses a **first-user-becomes-admin** system. This means the first person to register will automatically receive administrator privileges.

### Steps to Create Admin Account:

1. **Navigate to the Login Page**
   - Go to: `/login` or click "Admin Login" in the header

2. **Register Your Admin Account**
   - Enter a username (letters, numbers, and underscores only)
   - Enter a password (minimum 6 characters)
   - Click "Register New Account"

3. **Automatic Admin Access**
   - Your account will be created and you'll be automatically logged in
   - As the first user, you'll have full administrator privileges
   - You can now access the admin dashboard at `/admin`

### Login Format

- **Username**: Any alphanumeric username (e.g., `admin`, `sumit`, `techblog_admin`)
- **Password**: Your chosen password (minimum 6 characters)
- **Note**: The system automatically appends `@miaoda.com` to your username for authentication

### Example Credentials

You can create an admin account with credentials like:
- Username: `admin`
- Password: `admin123` (or any password you prefer)

### Admin Dashboard Access

Once logged in as admin, you can:
- Create, edit, and delete blog articles
- Manage categories
- Manage user accounts and roles
- View analytics and statistics

### Security Notes

1. **Change Default Credentials**: If you use simple credentials for testing, make sure to change them in production
2. **First User Only**: Only the first registered user gets admin privileges automatically
3. **Additional Admins**: You can promote other users to admin through the User Management page

### Sample Content

The blog has been pre-populated with 8 sample articles covering various technology topics:
1. The Future of Artificial Intelligence in Business
2. Automation Revolution: Transforming Industries
3. Modern Web Development Best Practices
4. SEO Strategies for 2025
5. Digital Marketing in the AI Era
6. Innovation in Technology Startups
7. Website Design Trends Shaping the Future
8. The Rise of Machine Learning in Everyday Applications

You can edit or delete these articles through the admin interface.

### Troubleshooting

**Can't access admin pages?**
- Make sure you're logged in
- Verify you were the first user to register
- Check that you're accessing `/admin` routes

**Forgot password?**
- Currently, password reset must be done through the database
- Contact your system administrator for assistance

### Support

For technical support or questions, please refer to the project documentation or contact the development team.
