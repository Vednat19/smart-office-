import api from "./api.js";

export async function sendMessage(question) {
  const data = await api.request("/chat", {
    method: "POST",
    body: JSON.stringify({ question }),
  });
  return data.answer;
}
