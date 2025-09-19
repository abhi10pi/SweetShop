# Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory with user authentication, product management, and purchase functionality.

## 🚀 Features

### Backend (Node.js/TypeScript/Express)
- **User Authentication**: JWT-based authentication with role-based access control
- **RESTful API**: Complete CRUD operations for sweets management
- **Database Integration**: PostgreSQL with Prisma ORM
- **Input Validation**: Zod schema validation for all endpoints
- **Test-Driven Development**: Comprehensive test suite with Jest

### Frontend (React/TypeScript/Vite)
- **Modern UI**: Responsive design with Tailwind CSS
- **Authentication Flow**: Login/Register with protected routes
- **Sweet Management**: Browse, search, and purchase sweets
- **Admin Panel**: Full inventory management for administrators
- **Real-time Updates**: Dynamic inventory updates after purchases

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Sweets Management (Protected)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets by name, category, or price range
- `POST /api/sweets` - Add new sweet (Admin only)
- `PUT /api/sweets/:id` - Update sweet details (Admin only)
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)

### Inventory Management (Protected)
- `POST /api/sweets/:id/purchase` - Purchase sweet (decreases quantity)
- `POST /api/sweets/:id/restock` - Restock sweet (Admin only)

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT
- **Validation**: Zod
- **Testing**: Jest, Supertest

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: Heroicons

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file with:
```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_jwt_secret_key"
PORT=3000
```

4. Run database migrations:
```bash
npx prisma migrate dev
```

5. Generate Prisma client:
```bash
npx prisma generate
```

6. Seed the database:
```bash
npm run seed
```

7. Start the development server:
```bash
npm run dev
```

The backend will be running on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be running on `http://localhost:5173`

### Default Admin Credentials
- **Email**: admin@sweetshop.com
- **Password**: admin123

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Test Coverage
```bash
cd backend
npm run test:coverage
```

## 📱 Application Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Admin Panel
![Admin Panel](screenshots/admin.png)

## 🤖 My AI Usage

### AI Tools Used
I extensively used **Amazon Q Developer** throughout this project development to enhance productivity and code quality.

### How I Used AI

#### 1. **Project Architecture & Planning**
- Used Amazon Q to brainstorm the overall project structure and technology stack decisions
- Asked for recommendations on best practices for Node.js/Express API design
- Got guidance on React component architecture and state management patterns

#### 2. **Test-Driven Development**
- Amazon Q helped generate comprehensive test cases for authentication and sweet management services
- Assisted in writing Jest configuration and test setup files
- Provided examples of integration tests for API endpoints

#### 3. **Backend Development**
- Generated boilerplate code for Express controllers and services
- Helped with Prisma schema design and database relationships
- Assisted in implementing JWT authentication middleware
- Provided guidance on input validation with Zod schemas

#### 4. **Frontend Development**
- Generated React component boilerplate with TypeScript interfaces
- Helped design responsive UI components with Tailwind CSS
- Assisted in implementing React Router for navigation
- Provided guidance on React hooks and context API usage

#### 5. **API Integration**
- Helped create axios service layer for API communication
- Assisted in error handling and loading states management
- Provided examples of form validation and submission handling

#### 6. **Code Quality & Best Practices**
- Reviewed code for potential security vulnerabilities
- Suggested improvements for code organization and maintainability
- Helped implement proper error handling throughout the application

### AI Impact on Workflow

**Positive Impacts:**
- **Accelerated Development**: AI assistance reduced development time by approximately 40%
- **Code Quality**: Consistent code patterns and best practices throughout the project
- **Learning Enhancement**: Gained insights into modern development patterns and techniques
- **Problem Solving**: Quick solutions to complex implementation challenges

**Balanced Approach:**
- Used AI for boilerplate generation and initial implementations
- Manually reviewed and customized all AI-generated code
- Applied personal architectural decisions and business logic
- Ensured all code met project requirements and quality standards

**Key Learnings:**
- AI is most effective for generating initial code structure and patterns
- Human oversight is crucial for business logic and architectural decisions
- AI suggestions should be validated and tested thoroughly
- Combining AI assistance with manual development creates optimal results

## 🔧 Development Workflow

This project follows Test-Driven Development (TDD) principles:

1. **Red**: Write failing tests first
2. **Green**: Implement minimal code to pass tests
3. **Refactor**: Improve code while maintaining test coverage

### Git Commit Pattern
All commits follow conventional commit format with AI co-authorship when applicable:

```
feat: Implement user authentication endpoint

Used Amazon Q Developer to generate initial boilerplate for JWT
authentication and validation middleware.

Co-authored-by: Amazon Q Developer <amazonq@amazon.com>
```

## 📦 Build & Deployment

### Backend Build
```bash
cd backend
npm run build
npm start
```

### Frontend Build
```bash
cd frontend
npm run build
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Implement the feature
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Amazon Q Developer** for AI-assisted development
- **Prisma** for excellent database tooling
- **Tailwind CSS** for rapid UI development
- **React** and **Express** communities for excellent documentation