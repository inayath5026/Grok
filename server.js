const Groq = require('groq-sdk');

// 1. Initialize Groq with your API key
const groq = new Groq({ apiKey: 'api-key' });

// 2. Function to ask a question and get a response
async function chat(question) {
  try {
    console.log("Question:", question); // Print the question first

    // Send the question to the Groq API
    const chatCompletion = await groq.chat.completions.create({
      model: "llama3-70b-8192",           // Model to use
      messages: [{ role: "user", content: question }], // Send user message
      max_tokens: 1024,                   // Limit the response length
      temperature: 1,                     // Higher = more creative response
      top_p: 1,
      stream: true                        // Enable streaming
    });

    // 3. Collect the streamed response
    let responseText = '';
    for await (const chunk of chatCompletion) {
      responseText += chunk.choices[0]?.delta?.content || '';
    }

    // 4. Print the final response
    console.log("\nAI Response:\n", responseText);

  } catch (error) {
    console.error('Error while getting AI response:', error);
  }
}

// 5. Call the function with a sample question
(async () => {
  await chat("What are the Datatypes in C#");
})();