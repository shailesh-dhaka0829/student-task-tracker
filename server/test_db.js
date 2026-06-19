const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Task = require('./models/Task');

const runTest = async () => {
  try {
    console.log('Connecting to database using MONGO_URI...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Database Connected Successfully!');

    // 1. Clear any existing test tasks
    await Task.deleteMany({ title: 'TEST_TASK_VERIFICATION' });

    // 2. Validate empty title failure
    console.log('\n--- Test 1: Validating rejection of empty title ---');
    try {
      await Task.create({
        title: '',
        description: 'Test description',
        due_date: new Date()
      });
      console.error('FAIL: Database accepted empty title! Validation failed.');
      process.exit(1);
    } catch (err) {
      console.log('PASS: Empty title was rejected. Error:', err.message);
    }

    // 3. Create a valid task (pending, due yesterday, to test overdue count)
    console.log('\n--- Test 2: Creating a pending overdue task ---');
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    const task = await Task.create({
      title: 'TEST_TASK_VERIFICATION',
      description: 'Validate overdue statistics calculation',
      due_date: yesterday,
      status: 'pending',
      priority: 'high'
    });
    console.log('PASS: Task created successfully. ID:', task._id);

    // 4. Create a valid completed task
    console.log('\n--- Test 3: Creating a completed task ---');
    const completedTask = await Task.create({
      title: 'TEST_TASK_VERIFICATION',
      description: 'Validate completed stats count',
      due_date: new Date(),
      status: 'completed',
      priority: 'low'
    });
    console.log('PASS: Completed task created successfully.');

    // 5. Test stats computation (Total, Pending, Completed, Overdue)
    console.log('\n--- Test 4: Running statistics aggregates ---');
    const now = new Date();
    const [total, pending, completed, overdue] = await Promise.all([
      Task.countDocuments({ title: 'TEST_TASK_VERIFICATION' }),
      Task.countDocuments({ title: 'TEST_TASK_VERIFICATION', status: 'pending' }),
      Task.countDocuments({ title: 'TEST_TASK_VERIFICATION', status: 'completed' }),
      Task.countDocuments({ 
        title: 'TEST_TASK_VERIFICATION', 
        status: { $ne: 'completed' }, 
        due_date: { $lt: now } 
      })
    ]);

    console.log(`Stats for test tasks -> Total: ${total}, Pending: ${pending}, Completed: ${completed}, Overdue: ${overdue}`);
    
    if (total === 2 && pending === 1 && completed === 1 && overdue === 1) {
      console.log('PASS: Statistical counters are computed correctly!');
    } else {
      console.error('FAIL: Statistical calculations mismatch.');
      process.exit(1);
    }

    // 6. Cleanup
    console.log('\n--- Test 5: Cleaning up test tasks ---');
    const deleteResult = await Task.deleteMany({ title: 'TEST_TASK_VERIFICATION' });
    console.log(`PASS: Cleaned up database. Deleted ${deleteResult.deletedCount} items.`);
    
    await mongoose.disconnect();
    console.log('\nAll Backend validation tests passed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('VERIFICATION ERROR:', error.message);
    try { await mongoose.disconnect(); } catch(e) {}
    process.exit(1);
  }
};

runTest();
