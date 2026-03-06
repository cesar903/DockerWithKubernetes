import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState<string>("");

  // Buscar usuários do backend
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          console.error("Resposta inválida:", data);
          setUsers([]);
        }
      })
      .catch((err) => {
        console.error("Erro ao buscar usuários:", err);
        setUsers([]);
      });
  }, []);

  // Criar novo usuário
  const handleAddUser = async () => {
    if (!name) return;

    await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    setName("");

    // Atualiza lista
    const response = await fetch("/api/users");
    const data: User[] = await response.json();
    setUsers(data);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Sistema de Usuários</h1>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Digite o nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleAddUser}>Adicionar</button>
      </div>

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;