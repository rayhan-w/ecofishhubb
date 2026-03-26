#!/bin/bash

# MERN Stack Quick Start Script

echo "🚀 Starting MERN Stack Project..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Start backend in background
echo "🔧 Starting backend server..."
cd server
npm install > /dev/null 2>&1
npm run dev &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"
echo ""

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "🎨 Starting frontend..."
cd ..
npm install > /dev/null 2>&1
echo "✅ Frontend dependencies installed"
echo ""
echo "📱 Starting Vite dev server..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✨ Both servers are running!"
echo ""
echo "🌐 Frontend: http://localhost:5173"
echo "🔧 Backend:  http://localhost:5000"
echo ""
echo "Admin Panel: http://localhost:5173/admin"
echo "Admin Login: http://localhost:5173/admin/login"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for all background processes
wait
