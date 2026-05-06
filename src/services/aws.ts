export async function getUploadUrl(fileName: string, contentType: string) {
  const res = await fetch("https://lldss7vt1a.execute-api.us-west-2.amazonaws.com/upload-url", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ fileName, contentType })
  });

  if (!res.ok) throw new Error("Failed to get upload URL");
  return res.json();
}

export async function uploadFile(uploadUrl: string, file: File) {
  const res = await fetch(uploadUrl, {
    method: "PUT",
    body: file
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("S3 Upload Error Detail:", errorText);
    throw new Error(`Upload failed with status ${res.status}`);
  }
}

export async function analyzeReceipt(imageKey: string) {
  const res = await fetch("https://lldss7vt1a.execute-api.us-west-2.amazonaws.com/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ imageKey })
  });

  if (!res.ok) throw new Error("Analyze failed");
  return res.json();
}
