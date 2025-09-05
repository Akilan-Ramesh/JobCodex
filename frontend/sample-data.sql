-- Sample data for the questions table
-- Run this after creating the table schema

INSERT INTO questions (category, question_number, problem_name, date_created, problem_statement) VALUES
('Class Design', 1, 'Design a Basketball Conference System', '2024-01-15', 'Design a system to manage a basketball conference with multiple teams, players, and games. The system should handle team registration, player transfers, game scheduling, and statistics tracking. Consider scalability for conferences with hundreds of teams.'),

('Debugging', 2, 'Fix Memory Leak in React Component', '2024-01-16', 'A React component is causing memory leaks due to improper cleanup of event listeners and timers. The component uses useEffect hooks but doesn''t properly clean up subscriptions. Identify and fix the memory leak issues.'),

('Prompt Engineering', 3, 'Improve AI Prompt for Code Generation', '2024-01-17', 'Given a poorly written prompt that generates inconsistent code, improve it to produce better, more reliable results. The original prompt: "Write code for a function that does stuff with data and returns something useful."'),

('Class Design', 4, 'Design a Parking Lot Management System', '2024-01-18', 'Design a parking lot management system that can handle different types of vehicles (cars, motorcycles, trucks), different parking spots, and payment processing. The system should support real-time availability checking and reservation features.'),

('Debugging', 5, 'Debug Race Condition in Async Function', '2024-01-19', 'A Node.js application has a race condition in an async function that processes user data. Multiple requests can modify the same user record simultaneously, causing data corruption. Identify and fix the race condition.'),

('Prompt Engineering', 6, 'Write Better Prompt for Data Analysis', '2024-01-20', 'Improve this prompt for better data analysis results: "Look at this data and tell me what you find." The data contains sales figures, customer demographics, and product performance metrics.'),

('Class Design', 7, 'Design a Social Media Feed Algorithm', '2024-01-21', 'Design a social media feed algorithm that prioritizes content based on user engagement, recency, and relevance. The system should handle millions of users and update feeds in real-time while maintaining good performance.'),

('Debugging', 8, 'Fix Infinite Loop in Sorting Algorithm', '2024-01-22', 'A custom sorting algorithm is getting stuck in an infinite loop when processing certain input arrays. The algorithm uses a modified quicksort approach but has a logical error in the partitioning step.'),

('Prompt Engineering', 9, 'Optimize Prompt for Image Generation', '2024-01-23', 'Given a prompt that generates low-quality images, improve it to produce better visual results. The original prompt: "Make a picture of a cat" - improve it to generate more detailed, high-quality images.'),

('Class Design', 10, 'Design a File Storage System', '2024-01-24', 'Design a distributed file storage system that can handle large files, provide redundancy, and support concurrent access. The system should be fault-tolerant and scalable to petabytes of data.'),

('Debugging', 11, 'Fix Memory Corruption in C++ Program', '2024-01-25', 'A C++ program is experiencing memory corruption that causes segmentation faults. The issue appears to be related to buffer overflows and improper memory management. Identify and fix the memory issues.'),

('Prompt Engineering', 12, 'Create Effective Prompt for Code Review', '2024-01-26', 'Write a comprehensive prompt for an AI to perform code reviews. The prompt should help identify bugs, security issues, performance problems, and code quality issues in various programming languages.');
