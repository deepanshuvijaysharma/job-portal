Job Portal

A full-stack job portal web application that connects job seekers with recruiters, allowing users to browse openings, manage profiles, and apply for jobs seamlessly.

Live Demo

Deployed Application: https://job-portal-client-peach-rho.vercel.app/

Features

• User Authentication: Secure registration and login for job seekers and recruiters.
• Job Listings & Search: Browse, search, and filter available job openings by role, location, or category.
• Job Management: Recruiters can post, update, and manage job listings.
• Application Tracking: Candidates can apply to jobs and track their application status.
• Responsive Design: Optimized interface for desktop and mobile devices.

Project Structure

Show Code
Download diagram SVG

Tech Stack

• Frontend: React / Next.js, HTML5, CSS3, JavaScript (hosted on Vercel)
• Backend: Node.js, Express.js (or Spring Boot / Java — update based on your server setup)
• Database: MongoDB / PostgreSQL (update based on your database)

Getting Started


Prerequisites

• Node.js (v18 or higher) and npm installed
• Git

Installation

1. Clone the repository:bash
git clone https://github.com/deepanshuvijaysharma/job-portal.git
cd job-portal
Use code with caution.
2. Setup the Server:bash
cd server
npm install
Use code with caution.
Create a .env file in the server directory and add your environment variables (such as PORT, DATABASE_URL, and JWT_SECRET).
3. Setup the Client:bash
cd ../client
npm install
Use code with caution.
Create a .env file in the client directory to connect to your backend API (e.g., VITE_API_URL or NEXT_PUBLIC_API_URL).

Running Locally

1. Start the backend server:bash
cd server
npm run dev
Use code with caution.
2. Start the frontend client:bash
cd client
npm run dev
Use code with caution.
3. Open your browser and navigate to http://localhost:3000 (or http://localhost:5173 depending on your frontend setup).

Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

License

This project is open source and available under the MIT License.
