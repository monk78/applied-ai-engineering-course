export type Paper = { id: number; title: string };

const address = "http://localhost:8000/papers";

async function read<T>(response: Response): Promise<T> {
  if (response.ok) return response.json();
  if (response.status === 422) {
    const problem = await response.json();
    throw new Error(problem.detail[0].msg);
  }
  throw new Error(`The server answered ${response.status}`);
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
