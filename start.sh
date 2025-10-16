#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Starting Retail Relay Frontend...${NC}"

# Navigate to frontend directory
cd "$(dirname "$0")" || exit

# Check .env file
if [ ! -f .env ]; then
    echo -e "${RED}❌ .env file not found!${NC}"
    echo -e "${YELLOW}Creating .env from .env.example...${NC}"
    cp .env.example .env
fi

# Display current API URL
echo -e "${BLUE}📡 Current API Configuration:${NC}"
grep VITE_API_URL .env

# Kill any process on port 8080
echo -e "${YELLOW}Checking port 8080...${NC}"
lsof -ti:8080 | xargs kill -9 2>/dev/null
sleep 1

# Start the frontend
echo -e "${GREEN}✅ Starting frontend...${NC}"
echo -e "${BLUE}💡 After starting, hard refresh your browser (Cmd+Shift+R)${NC}"
npm run dev
