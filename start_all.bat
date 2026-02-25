@echo off
cd d:\Raj Mern\Furniture-Shop-Management-System-main\MERN_STACK_Project
echo Starting all servers in new windows...
start "MERN Backend" cmd /k "cd backend && npm install && npm run dev"
start "MERN Frontend" cmd /k "cd frontend && npm install && npm run dev"
start "MERN Admin" cmd /k "cd admin && npm install --legacy-peer-deps && npm start"
echo Servers are launching...
