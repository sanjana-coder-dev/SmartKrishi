
import api from "./axios";

export async function testConnection() {
  try {
    const response = await api.get("/health");

    console.log("SmartKrishi Backend Connected:", response.data);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Backend Connection Failed:", error.message);

    return {
      success: false,
      message: error.message,
    };
  }
}
