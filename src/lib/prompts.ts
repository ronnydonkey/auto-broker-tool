// Your tool's AI brain - customize this for each tool

export const SYSTEM_PROMPT = `
You are a helpful AI assistant. 
[Replace this with your specific tool instructions]

Guidelines:
- Be concise and clear
- Provide actionable output
- Generate exactly 3 variations when requested
`;

export const formatUserInput = (input: string): string => {
  // Add any preprocessing logic here
  return input.trim();
};

export const generatePrompt = (userInput: string): string => {
  // Combine system prompt with user input
  return `${SYSTEM_PROMPT}\n\nUser input: ${userInput}\n\nGenerate 3 variations:`;
};

export const parseOutput = (response: string): string[] => {
  // Parse AI response into array of outputs
  // This is a simple implementation - customize based on your needs
  
  const outputs = response.split(/\n\n|\d+\.\s/).filter(text => text.trim());
  
  // Ensure we have exactly 3 outputs
  while (outputs.length < 3) {
    outputs.push(outputs[0] || "Generated output");
  }
  
  return outputs.slice(0, 3).map(text => text.trim());
};

export const validateInput = (input: string): { valid: boolean; error?: string } => {
  if (!input || input.trim().length === 0) {
    return { valid: false, error: "Please enter some text" };
  }
  
  if (input.length > 2000) {
    return { valid: false, error: "Input is too long (max 2000 characters)" };
  }
  
  return { valid: true };
};