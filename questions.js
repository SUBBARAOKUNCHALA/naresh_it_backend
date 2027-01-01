// [section, question, options, index of correct option]
// This file stays on the server, so students never receive the answers.
const raw = [
  ['Java', 'Which component executes Java bytecode?', ['JDK', 'JVM', 'javac', 'JAR'], 1],
  ['Java', 'What is the size of an int in Java?', ['16 bits', '32 bits', '64 bits', 'Depends on the OS'], 1],
  ['Java', 'Which keyword is used to inherit a class?', ['implements', 'inherits', 'extends', 'super'], 2],
  ['Java', 'Which of these is not a Java primitive type?', ['int', 'boolean', 'String', 'char'], 2],
  ['Java', 'Which collection does not allow duplicate elements?', ['ArrayList', 'LinkedList', 'HashSet', 'Vector'], 2],
  ['Java', 'What does == compare for two objects?', ['Their contents', 'Their references', 'Their hash codes', 'Their class names'], 1],
  ['Java', 'Which block runs whether or not an exception is thrown?', ['catch', 'throw', 'finally', 'throws'], 2],
  ['Java', 'A final method cannot be:', ['Called', 'Overloaded', 'Overridden', 'Inherited'], 2],
  ['Java', 'What is the default value of a boolean instance variable?', ['true', 'false', 'null', '0'], 1],
  ['Java', 'Which is the entry point of a Java application?', ['public static void main(String[] args)', 'public void main(String[] args)', 'static int main()', 'public void start()'], 0],

  ['React', 'React is mainly a:', ['Database', 'Library for building user interfaces', 'Web server', 'CSS framework'], 1],
  ['React', 'JSX is:', ['A syntax extension to JavaScript', 'A new database language', 'A CSS preprocessor', 'A testing tool'], 0],
  ['React', 'Which hook adds state to a function component?', ['useEffect', 'useState', 'useRef', 'useMemo'], 1],
  ['React', 'Props in React are:', ['Changed by the child', 'Read-only for the child', 'Stored in the database', 'Only strings'], 1],
  ['React', 'Why is the key prop used in lists?', ['To style items', 'To identify items between renders', 'To encrypt data', 'To sort items'], 1],
  ['React', 'Which hook is used for side effects such as fetching data?', ['useEffect', 'useId', 'useContext', 'useReducer'], 0],
  ['React', 'useEffect with an empty dependency array runs (outside Strict Mode):', ['After every render', 'After the first mount only', 'Before the first render', 'Never'], 1],
  ['React', 'What does useRef return?', ['A promise', 'An object with a current property', 'A state setter', 'A new component'], 1],
  ['React', 'What helps avoid passing props through many levels?', ['Context API', 'Fragments', 'Portals', 'Strict Mode'], 0],
  ['React', 'A controlled input gets its value from:', ['The DOM only', 'React state', 'Local storage', 'CSS'], 1],

  ['Aptitude', 'What is 25% of 240?', ['48', '60', '64', '72'], 1],
  ['Aptitude', 'Find the next number: 2, 6, 12, 20, 30, ?', ['36', '40', '42', '44'], 2],
  ['Aptitude', 'A train travels 180 km in 3 hours. Its speed in m/s is about:', ['16.67', '18', '50', '60'], 0],
  ['Aptitude', 'The average of 10, 20, 30, 40 and 50 is:', ['25', '30', '35', '40'], 1],
  ['Aptitude', 'A can do a job in 10 days and B in 15 days. Working together they take:', ['5 days', '6 days', '8 days', '12.5 days'], 1],
  ['Aptitude', 'An item bought for Rs 500 is sold for Rs 600. The profit is:', ['10%', '16.67%', '20%', '25%'], 2],
  ['Aptitude', 'Simple interest on Rs 2000 at 5% a year for 3 years is:', ['Rs 100', 'Rs 200', 'Rs 300', 'Rs 315'], 2],
  ['Aptitude', 'If CAT is coded as DBU, then DOG is coded as:', ['EPH', 'CNF', 'EPG', 'FQI'], 0],
  ['Aptitude', 'Two numbers are in the ratio 3:5 and add up to 64. The larger is:', ['24', '32', '40', '45'], 2],
  ['Aptitude', 'Which is the odd one out?', ['Square', 'Triangle', 'Circle', 'Cube'], 3],
];

module.exports = raw.map(([section, question, options, answer], i) => ({
  id: i + 1, section, question, options, answer,
}));
