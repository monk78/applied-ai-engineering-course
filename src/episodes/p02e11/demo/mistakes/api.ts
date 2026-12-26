export type Paper = { id: number; title: string };

const address = "http://localhost:8000/papers";

async function read<T>(response: Response): Promise<T> {
  return response.json();
}

export async function listPapers() {
  return read<Paper[]>(await fetch(address));
}

export async function addPaper(title: string) {
  const response = await fetch(address, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return read<Paper>(response);
}
