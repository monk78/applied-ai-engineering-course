import { useEffect, useState } from "react";
import { addPaper, listPapers, type Paper } from "./api";

export default function App() {
  const [papers, setPapers] = useState<Paper[]>();
  const [error, setError] = useState("");

  function load() {
    setError("");
    listPapers()
      .then(setPapers)
      .catch(() => setError("The server is not answering."));
  }
  useEffect(load, []);

  async function save(form: FormData) {
    try {
      const paper = await addPaper(String(form.get("title")));
      setPapers([...(papers ?? []), paper]);
      setError("");
    } catch (problem) {
      setError((problem as Error).message);
    }
  }

  return (
    <main>
      <h1>My papers</h1>
      {!papers && !error && <p>Loading...</p>}
      <ul>{papers?.map((paper) => <li key={paper.id}>{paper.title}</li>)}</ul>
      {papers?.length === 0 && <p>No papers yet</p>}
      <form action={save}>
        <input name="title" placeholder="Title of a paper" />
        <button>Add</button>
      </form>
      {error && (
        <p role="alert">
          {error} <button onClick={load}>Try again</button>
        </p>
      )}
    </main>
  );
}
