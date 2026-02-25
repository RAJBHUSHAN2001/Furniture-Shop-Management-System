@echo off
cd /d "d:\Raj Mern\Furniture-Shop-Management-System-main\MERN_STACK_Project"
if not exist .git (
    git init
)
git add .
git commit -m "Overwrite with current local code and ESLint fixes"
git remote remove origin
git remote add origin "https://github.com/RAJBHUSHAN2001/Furniture-Shop-Management-System.git"
git branch -M main
git push -u origin main --force
