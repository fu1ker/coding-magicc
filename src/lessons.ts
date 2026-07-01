export type Lesson = {
  id: number;
  title: string;
  description: string;
  instructions: string;
  initialCode: string;
  expectedOutput?: string;
};

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "1. Make it Talk! 🗣️",
    description: "Computers only talk when we tell them to! We use the magic word 'print' to make them say things.",
    instructions: 'Type this exactly: print("Hello")',
    initialCode: 'print("Hello")',
    expectedOutput: "Hello",
  },
  {
    id: 2,
    title: "2. Math Machine 🧮",
    description: "Computers are super fast at math. You can ask them to add, subtract, or multiply!",
    instructions: "Try adding some numbers like: print(5 + 4)",
    initialCode: "print(5 + 4)",
    expectedOutput: "9",
  },
  {
    id: 3,
    title: "3. Name Tags (Variables) 🏷️",
    description: "We can save words in boxes called 'variables'. Let's make a box named 'pet' and put 'Dog' in it.",
    instructions: "Make a variable and print it out!",
    initialCode: 'pet = "Dog"\nprint(pet)',
    expectedOutput: "Dog",
  },
  {
    id: 4,
    title: "4. Free Play! 🚀",
    description: "You are a Lua Master now! Try writing anything you want.",
    instructions: "Use print() and math to see what happens.",
    initialCode: '-- Write your code here!\nprint("I am a coder!")\n',
  },
];
