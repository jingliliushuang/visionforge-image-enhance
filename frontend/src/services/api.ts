const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000";

export type EnhanceResult = {
  id: string;
  status: string;
  original_url: string;
  result_url: string;
  filename: string;
  algorithm: string;
};

export async function enhanceImage(file: File): Promise<EnhanceResult> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/images/enhance`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    let message = "图片增强失败，请稍后重试。";

    try {
      const data = await response.json();
      message = data.detail || message;
    } catch {
      // Keep default error message.
    }

    throw new Error(message);
  }

  return response.json();
}

export async function getHistory(): Promise<EnhanceResult[]> {
  const response = await fetch(`${API_BASE_URL}/api/images/history`);

  if (!response.ok) {
    return [];
  }

  return response.json();
}
