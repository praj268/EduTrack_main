import { SyllabusItem } from '../types/learning';

export const syllabusTemplates: Record<string, SyllabusItem[]> = {
  sql: [
    { day: 1, topic: 'Introduction to Databases', description: 'Understanding databases and SQL basics' },
    { day: 2, topic: 'SELECT Statements', description: 'Basic queries and filtering data' },
    { day: 3, topic: 'WHERE Clauses', description: 'Conditional filtering and operators' },
    { day: 4, topic: 'ORDER BY and LIMIT', description: 'Sorting and limiting results' },
    { day: 5, topic: 'JOINs - Part 1', description: 'INNER JOIN and basic relationships' },
    { day: 6, topic: 'JOINs - Part 2', description: 'LEFT, RIGHT, and OUTER JOINs' },
    { day: 7, topic: 'GROUP BY and Aggregation', description: 'Grouping data and aggregate functions' },
    { day: 8, topic: 'HAVING Clause', description: 'Filtering grouped data' },
    { day: 9, topic: 'Subqueries', description: 'Nested queries and correlated subqueries' },
    { day: 10, topic: 'INSERT, UPDATE, DELETE', description: 'Data manipulation operations' },
    { day: 11, topic: 'CREATE and ALTER', description: 'Database schema design' },
    { day: 12, topic: 'Indexes and Performance', description: 'Optimizing query performance' },
    { day: 13, topic: 'Views and Stored Procedures', description: 'Advanced database objects' },
    { day: 14, topic: 'Transactions and ACID', description: 'Database consistency and transactions' },
    { day: 15, topic: 'Advanced Topics', description: 'Window functions and advanced queries' }
  ],
  html: [
    { day: 1, topic: 'HTML Basics', description: 'Structure, tags, and elements' },
    { day: 2, topic: 'Text Elements', description: 'Headings, paragraphs, and formatting' },
    { day: 3, topic: 'Links and Navigation', description: 'Anchor tags and navigation' },
    { day: 4, topic: 'Images and Media', description: 'Adding images and multimedia content' },
    { day: 5, topic: 'Lists and Tables', description: 'Organizing data in lists and tables' },
    { day: 6, topic: 'Forms - Part 1', description: 'Input fields and form structure' },
    { day: 7, topic: 'Forms - Part 2', description: 'Advanced form elements and validation' },
    { day: 8, topic: 'Semantic HTML', description: 'Semantic elements and accessibility' },
    { day: 9, topic: 'HTML5 Features', description: 'New HTML5 elements and APIs' },
    { day: 10, topic: 'Meta Tags and SEO', description: 'Optimizing for search engines' },
    { day: 11, topic: 'Responsive Images', description: 'Adaptive images for different devices' },
    { day: 12, topic: 'Accessibility', description: 'Making web content accessible' },
    { day: 13, topic: 'Performance Optimization', description: 'Optimizing HTML for performance' },
    { day: 14, topic: 'Best Practices', description: 'Clean, maintainable HTML code' },
    { day: 15, topic: 'Project Building', description: 'Building a complete HTML website' }
  ],
  css: [
    { day: 1, topic: 'CSS Basics', description: 'Selectors, properties, and values' },
    { day: 2, topic: 'Box Model', description: 'Understanding margins, padding, and borders' },
    { day: 3, topic: 'Colors and Typography', description: 'Styling text and using colors' },
    { day: 4, topic: 'Layout - Display', description: 'Block, inline, and inline-block elements' },
    { day: 5, topic: 'Positioning', description: 'Static, relative, absolute, and fixed positioning' },
    { day: 6, topic: 'Flexbox - Part 1', description: 'Flexible box layout basics' },
    { day: 7, topic: 'Flexbox - Part 2', description: 'Advanced flexbox techniques' },
    { day: 8, topic: 'Grid Layout - Part 1', description: 'CSS Grid fundamentals' },
    { day: 9, topic: 'Grid Layout - Part 2', description: 'Advanced grid techniques' },
    { day: 10, topic: 'Responsive Design', description: 'Media queries and mobile-first design' },
    { day: 11, topic: 'Animations and Transitions', description: 'Adding motion to web pages' },
    { day: 12, topic: 'Transforms', description: '2D and 3D transformations' },
    { day: 13, topic: 'CSS Variables', description: 'Custom properties and theming' },
    { day: 14, topic: 'Modern CSS Features', description: 'Latest CSS specifications' },
    { day: 15, topic: 'CSS Architecture', description: 'Organizing and maintaining CSS code' }
  ],
  javascript: [
    { day: 1, topic: 'JavaScript Basics', description: 'Variables, data types, and operators' },
    { day: 2, topic: 'Control Flow', description: 'Conditions and loops' },
    { day: 3, topic: 'Functions', description: 'Function declarations and expressions' },
    { day: 4, topic: 'Objects and Arrays', description: 'Working with complex data types' },
    { day: 5, topic: 'DOM Manipulation', description: 'Interacting with HTML elements' },
    { day: 6, topic: 'Events', description: 'Handling user interactions' },
    { day: 7, topic: 'Scope and Closures', description: 'Understanding variable scope' },
    { day: 8, topic: 'Array Methods', description: 'map, filter, reduce, and more' },
    { day: 9, topic: 'Promises and Async', description: 'Asynchronous JavaScript' },
    { day: 10, topic: 'Fetch API', description: 'Making HTTP requests' },
    { day: 11, topic: 'Error Handling', description: 'Try-catch and error management' },
    { day: 12, topic: 'ES6+ Features', description: 'Modern JavaScript syntax' },
    { day: 13, topic: 'Modules', description: 'Organizing code with modules' },
    { day: 14, topic: 'Local Storage', description: 'Client-side data storage' },
    { day: 15, topic: 'Project Building', description: 'Building a complete JavaScript application' }
  ],
  python: [
    { day: 1, topic: 'Python Basics', description: 'Variables, data types, and syntax' },
    { day: 2, topic: 'Control Flow', description: 'If statements and loops' },
    { day: 3, topic: 'Functions', description: 'Defining and calling functions' },
    { day: 4, topic: 'Data Structures', description: 'Lists, dictionaries, and tuples' },
    { day: 5, topic: 'String Manipulation', description: 'Working with text data' },
    { day: 6, topic: 'File I/O', description: 'Reading and writing files' },
    { day: 7, topic: 'Error Handling', description: 'Exception handling and debugging' },
    { day: 8, topic: 'Object-Oriented Programming', description: 'Classes and objects' },
    { day: 9, topic: 'Modules and Packages', description: 'Code organization and imports' },
    { day: 10, topic: 'Working with APIs', description: 'HTTP requests and JSON' },
    { day: 11, topic: 'Data Analysis with Pandas', description: 'Introduction to data manipulation' },
    { day: 12, topic: 'Data Visualization', description: 'Creating charts and graphs' },
    { day: 13, topic: 'Web Scraping', description: 'Extracting data from websites' },
    { day: 14, topic: 'Testing', description: 'Writing and running tests' },
    { day: 15, topic: 'Project Development', description: 'Building a complete Python application' }
  ],
  react: [
    { day: 1, topic: 'React Fundamentals', description: 'Components and JSX' },
    { day: 2, topic: 'Props and State', description: 'Component communication and state management' },
    { day: 3, topic: 'Event Handling', description: 'Handling user interactions' },
    { day: 4, topic: 'Conditional Rendering', description: 'Dynamic content rendering' },
    { day: 5, topic: 'Lists and Keys', description: 'Rendering lists of components' },
    { day: 6, topic: 'Forms and Controlled Components', description: 'Handling form inputs' },
    { day: 7, topic: 'Component Lifecycle', description: 'useEffect and lifecycle methods' },
    { day: 8, topic: 'Custom Hooks', description: 'Creating reusable logic' },
    { day: 9, topic: 'Context API', description: 'Global state management' },
    { day: 10, topic: 'React Router', description: 'Navigation and routing' },
    { day: 11, topic: 'HTTP Requests', description: 'Fetching data from APIs' },
    { day: 12, topic: 'State Management', description: 'Advanced state patterns' },
    { day: 13, topic: 'Performance Optimization', description: 'useMemo, useCallback, and optimization' },
    { day: 14, topic: 'Testing React Apps', description: 'Unit and integration testing' },
    { day: 15, topic: 'Deployment', description: 'Building and deploying React applications' }
  ],
  nodejs: [
    { day: 1, topic: 'Node.js Fundamentals', description: 'Runtime environment and modules' },
    { day: 2, topic: 'File System', description: 'Reading and writing files' },
    { day: 3, topic: 'HTTP Module', description: 'Creating web servers' },
    { day: 4, topic: 'Express.js Basics', description: 'Web framework fundamentals' },
    { day: 5, topic: 'Routing', description: 'Handling different endpoints' },
    { day: 6, topic: 'Middleware', description: 'Request processing pipeline' },
    { day: 7, topic: 'Template Engines', description: 'Rendering dynamic content' },
    { day: 8, topic: 'Database Integration', description: 'Connecting to databases' },
    { day: 9, topic: 'Authentication', description: 'User authentication and sessions' },
    { day: 10, topic: 'RESTful APIs', description: 'Building REST APIs' },
    { day: 11, topic: 'Error Handling', description: 'Managing errors and exceptions' },
    { day: 12, topic: 'Testing', description: 'Unit and integration testing' },
    { day: 13, topic: 'Security', description: 'Securing Node.js applications' },
    { day: 14, topic: 'Performance', description: 'Optimization and monitoring' },
    { day: 15, topic: 'Deployment', description: 'Deploying to production environments' }
  ],
  algorithms: [
    { day: 1, topic: 'Algorithm Basics', description: 'Big O notation and complexity analysis' },
    { day: 2, topic: 'Arrays and Strings', description: 'Basic data manipulation' },
    { day: 3, topic: 'Two Pointers', description: 'Efficient array traversal techniques' },
    { day: 4, topic: 'Sliding Window', description: 'Substring and subarray problems' },
    { day: 5, topic: 'Recursion', description: 'Recursive problem solving' },
    { day: 6, topic: 'Binary Search', description: 'Efficient searching algorithms' },
    { day: 7, topic: 'Sorting Algorithms', description: 'Bubble, merge, and quick sort' },
    { day: 8, topic: 'Linked Lists', description: 'Linear data structures' },
    { day: 9, topic: 'Stacks and Queues', description: 'LIFO and FIFO data structures' },
    { day: 10, topic: 'Trees', description: 'Binary trees and traversals' },
    { day: 11, topic: 'Binary Search Trees', description: 'Efficient searching in trees' },
    { day: 12, topic: 'Hash Tables', description: 'Key-value pair data structures' },
    { day: 13, topic: 'Graphs', description: 'Graph representation and traversal' },
    { day: 14, topic: 'Dynamic Programming', description: 'Optimization problems' },
    { day: 15, topic: 'Advanced Topics', description: 'Greedy algorithms and backtracking' }
  ]
};

export function generateSyllabus(subject: string, duration: number): SyllabusItem[] {
  const template = syllabusTemplates[subject] || syllabusTemplates.javascript;
  
  if (duration <= template.length) {
    return template.slice(0, duration);
  }
  
  // If duration is longer than template, extend it
  const extended = [...template];
  const remaining = duration - template.length;
  
  for (let i = 0; i < remaining; i++) {
    extended.push({
      day: template.length + i + 1,
      topic: `Advanced ${subject.charAt(0).toUpperCase() + subject.slice(1)} - Part ${i + 1}`,
      description: `Advanced concepts and practical applications`
    });
  }
  
  return extended;
}