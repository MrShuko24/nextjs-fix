"use client";

import { useEffect, useState } from "react";

interface IUser {
  _id: string;
  name: string;
  email: string;
}

export default function Page() {
  const [users, setUsers] = useState<IUser[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Load users
  useEffect(() => {
    async function loadUsers() {
      try {
        const res = await fetch("/api/users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Error loading users:", err);
      }
    }
    loadUsers();
  }, []);

  // ADD
  const handleAdd = async () => {
    if (!name || !email) return;

    await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify({ name, email }),
    });

    setName("");
    setEmail("");

    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };

  // UPDATE
  const handleUpdate = async () => {
    if (!editingId) return;

      await fetch(`/api/users/${editingId}`, {
          method: "PUT",
          body: JSON.stringify({ name, email }),
          headers: { "Content-Type": "application/json" }
      });


    setEditingId(null);
    setName("");
    setEmail("");

    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };


  // DELETE
  const handleDelete = async (id: string) => {
    await fetch(`/api/users/${id}`, {
      method: "DELETE",
    });


    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  };


  return (
      <div style={{ maxWidth: 600, margin: "50px auto", textAlign: "center" }}>
        <h1 style={{ marginBottom: 30 }}>Quản lý người dùng</h1>

        <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 10,
              boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
              marginBottom: 30,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
        >
          <input
              placeholder="Tên người dùng"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "95.4%",
                padding: 12,
                borderRadius: 8,
                border: "1px solid #dcdcdc",
                fontSize: 15,
              }}
          />

          <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "95.4%",
                padding: 12,
                borderRadius: 8,
                border: "1px solid #dcdcdc",
                fontSize: 15,
              }}
          />

          {editingId ? (
              <button
                  onClick={handleUpdate}
                  style={{
                    width: "100%",
                    padding: 14,
                    background: "#f39c12",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    fontSize: 16,
                    cursor: "pointer",
                  }}
              >
                Cập nhật
              </button>
          ) : (
              <button
                  onClick={handleAdd}
                  style={{
                    width: "100%",
                    padding: 14,
                    background: "#2ecc71",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    fontSize: 16,
                    cursor: "pointer",
                  }}
              >
                Thêm mới
              </button>
          )}
        </div>

        <div style={{ marginTop: 20 }}>
          {users.map((u) => (
              <div
                  key={u._id}
                  style={{
                    background: "#fff",
                    padding: 20,
                    borderRadius: 10,
                    marginBottom: 15,
                    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                    textAlign: "left",
                  }}
              >
                <b style={{ fontSize: 17 }}>{u.name}</b>
                <p style={{ margin: "6px 0", opacity: 0.7 }}>{u.email}</p>

                <div style={{ marginTop: 10 }}>
                  <button
                      onClick={() => {
                        setEditingId(u._id);
                        setName(u.name);
                        setEmail(u.email);
                      }}
                      style={{
                        background: "#3498db",
                        color: "#fff",
                        padding: "8px 14px",
                        border: "none",
                        borderRadius: 6,
                        marginRight: 10,
                        cursor: "pointer",
                      }}
                  >
                    Sửa
                  </button>

                  <button
                      onClick={() => handleDelete(u._id)}
                      style={{
                        background: "#e74c3c",
                        color: "#fff",
                        padding: "8px 14px",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                  >
                    Xóa
                  </button>
                </div>
              </div>
          ))}
        </div>
      </div>
  );
}
