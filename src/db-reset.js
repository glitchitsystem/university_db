import sequelize from './database.js';
import { setupAssociations } from './models.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '..', 'university.db');

async function resetDatabase() {
  try {
    console.log('Resetting database...');
    
    // Setup associations
    setupAssociations();
    
    // Close any existing connections
    await sequelize.close();
    
    // Remove the database file if it exists
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
      console.log('Deleted existing database file');
    }
    
    // Re-initialize sequelize
    sequelize.connectionManager.initializeTypeormDriver();
    
    // Sync all models (create fresh tables)
    await sequelize.sync({ force: true });
    
    console.log('✅ Database reset completed successfully!');
    console.log('All tables have been recreated.');
    
    process.exit(0);
  } catch (error) {
    console.error('Error resetting database:', error);
    process.exit(1);
  }
}

resetDatabase();
