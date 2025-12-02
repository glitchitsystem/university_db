import sequelize from './database.js';
import { setupAssociations } from './models.js';

async function setupDatabase() {
  try {
    console.log('Setting up database...');
    
    // Setup associations
    setupAssociations();
    
    // Sync all models with database (create tables if they don't exist)
    await sequelize.sync({ force: false });
    
    console.log('✅ Database setup completed successfully!');
    console.log('Tables created.');
    
    process.exit(0);
  } catch (error) {
    console.error('Error setting up database:', error);
    process.exit(1);
  }
}

setupDatabase();
