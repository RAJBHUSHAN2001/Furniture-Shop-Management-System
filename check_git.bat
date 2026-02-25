@echo off
git init > git_result.txt 2>&1
echo "GIT_INIT_DONE" >> git_result.txt
git status >> git_result.txt 2>&1
echo "FINISHED" >> git_result.txt
