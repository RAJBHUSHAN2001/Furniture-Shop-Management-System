@echo off
cd d:\Raj Mern\Furniture-Shop-Management-System-main\MERN_STACK_Project\frontend
echo Installing frontend dependencies...
call npm.cmd install
echo Frontend dependencies installed.

cd d:\Raj Mern\Furniture-Shop-Management-System-main\MERN_STACK_Project\admin
echo Installing admin dependencies...
call npm.cmd install --legacy-peer-deps
echo Admin dependencies installed.
