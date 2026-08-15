import { useEffect, useState } from "react";
import axios from "axios";

function AdminContact() {

  const [showModal, setShowModal] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    const token = localStorage.getItem("adminToken");

    try {
      const res = await axios.get("http://localhost:5000/api/contact", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessages(res.data);
    } catch (error) {
      console.error("Error fetching contact messages", error);
    }
  };

  const deleteMessage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );
    if (!confirmDelete) return;

    const token = localStorage.getItem("adminToken");

    try {
      await axios.delete(
        `http://localhost:5000/api/contact/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchMessages();
    } catch (error) {
      alert("Error deleting message");
    }
  };

  // ✅ MOVE sendReply INSIDE component
  const sendReply = async () => {
    const token = localStorage.getItem("adminToken");

    try {
      await axios.post(
        `http://localhost:5000/api/contact/${selectedMessageId}/reply`,
        { replyMessage: replyText },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Reply sent successfully");

      setShowModal(false);
      setReplyText("");

    } catch (error) {
      console.error("Reply error:", error);
      alert("❌ Failed to send reply");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div style={page}>
      <div style={contentWrapper}>
        <h1 style={title}>Contact Messages</h1>

        {messages.length === 0 ? (
          <p style={noData}>No messages found.</p>
        ) : (
          <div style={tableContainer}>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Name</th>
                  <th style={th}>Email</th>
                  <th style={th}>Message</th>
                  <th style={th}>Date</th>
                  <th style={th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg._id}>
                    <td style={td}>{msg.name}</td>
                    <td style={td}>{msg.email}</td>
                    <td style={{ ...td, maxWidth: "350px", textAlign: "left" }}>
                      {msg.message}
                    </td>
                    <td style={td}>
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </td>
                    <td style={td}>
                      <button
                        style={replyBtn}
                        onClick={() => {
                          setSelectedMessageId(msg._id);
                          setShowModal(true);
                        }}
                      >
                        Reply
                      </button>

                      <button
                        style={deleteBtn}
                        onClick={() => deleteMessage(msg._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3>Reply to Customer</h3>

            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows="5"
              style={modalTextarea}
              placeholder="Type your reply here..."
            />

            <div style={{ marginTop: "15px", textAlign: "right" }}>
              <button
                style={modalCancel}
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

              <button
                style={modalSend}
                onClick={sendReply}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ✅ styles remain same */

const page = {
  minHeight: "100vh",
  background: "#0f0f0f",
  display: "flex",
  justifyContent: "center",
  paddingTop: "80px",
};

const contentWrapper = {
  width: "90%",
  maxWidth: "1200px",
};

const title = {
  fontSize: "36px",
  color: "#c59d5f",
  marginBottom: "40px",
  textAlign: "center",
};

const tableContainer = {
  background: "rgba(255,255,255,0.05)",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "center",
};

const th = {
  padding: "16px",
  background: "#1a1a1a",
  color: "#c59d5f",
  fontWeight: "600",
};

const td = {
  padding: "14px",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
  fontSize: "14px",
  wordBreak: "break-word",
};

const deleteBtn = {
  padding: "6px 14px",
  background: "#c59d5f",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

const replyBtn = {
  padding: "6px 12px",
  background: "#4caf50",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  color: "white",
  marginRight: "8px",
};

const modalOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalBox = {
  background: "#1a1a1a",
  padding: "30px",
  borderRadius: "10px",
  width: "400px",
};

const modalTextarea = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "none",
};

const modalCancel = {
  padding: "8px 14px",
  marginRight: "10px",
  background: "#555",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  color: "white",
};

const modalSend = {
  padding: "8px 14px",
  background: "#c59d5f",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const noData = {
  textAlign: "center",
  opacity: 0.7,
  marginTop: "20px",
};

export default AdminContact;