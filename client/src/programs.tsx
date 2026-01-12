import { useEffect, useState } from "react";

interface Program {
  id: number;
  title: string;
  synopsis: string;
  poster: string;
  country: string;
  year: number;
}

export default function Programs() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    fetch("http://localhost:3310/api/programs")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur réseau");
        }
        return response.json();
      })
      .then((data) => {
        setPrograms(data);
      })
      .catch((error) => {
        console.error("Error fetching programs data:", error);
      });
  }, []);

  return (
    <div>
      <h1>Programs Page</h1>
      <ul>
        {programs.map((program) => (
          <li key={program.id}>
            <strong>{program.title}</strong> — {program.synopsis}
          </li>
        ))}
      </ul>
    </div>
  );
}