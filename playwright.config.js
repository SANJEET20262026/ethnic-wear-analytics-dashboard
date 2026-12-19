import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests',use:{baseURL:'http://127.0.0.1:5173',headless:true},webServer:[{command:'npm run server',url:'http://127.0.0.1:4000/api/health',reuseExistingServer:!process.env.CI},{command:'npm run client -- --host 127.0.0.1',url:'http://127.0.0.1:5173',reuseExistingServer:!process.env.CI}],reporter:'list'});
