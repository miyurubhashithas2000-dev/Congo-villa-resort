import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await axios.get("http://localhost:5000/api/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBookings(res.data);
    } catch (error) {
      console.error("Error fetching bookings", error);
    }
  };

  const updateStatus = async (id, newStatus) => {
    const token = localStorage.getItem("adminToken");

    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Error updating status");
    }
  };

  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("adminToken");

      await axios.delete(
        `http://localhost:5000/api/bookings/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBookings();
    } catch (error) {
      console.error("Error deleting booking", error);
    }
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    localStorage.removeItem("adminToken");
    window.location.href = "/admin-login";
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div style={page}>
      <div style={contentWrapper}>
        <h1 style={title}>Admin Booking Dashboard & Contact Messages</h1>

        <div style={topBar}>
          <button style={logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>

        {bookings.length === 0 ? (
          <p style={noData}>No bookings available.</p>
        ) : (
          <>
            <div style={tableContainer}>
              <table style={table}>
                <thead>
                  <tr>
                    <th style={th}>Name</th>
                    <th style={th}>Check‑In</th>
                    <th style={th}>Check‑Out</th>
                    <th style={th}>Guests</th>
                    <th style={th}>Status</th>
                    <th style={th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking._id}>
                      <td style={td}>{booking.fullName}</td>
                      <td style={td}>
                        {new Date(booking.checkIn).toLocaleDateString()}
                      </td>
                      <td style={td}>
                        {new Date(booking.checkOut).toLocaleDateString()}
                      </td>
                      <td style={td}>{booking.guests}</td>
                      <td style={td}>
                        <span
                          style={{
                            color:
                              booking.status === "Approved"
                                ? "lightgreen"
                                : booking.status === "Rejected"
                                ? "red"
                                : "orange",
                            fontWeight: "bold",
                          }}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td style={td}>
                        <button
                          style={{ ...actionBtn, background: "green" }}
                          onClick={() =>
                            updateStatus(booking._id, "Approved")
                          }
                        >
                          Approve
                        </button>

                        <button
                          style={{
                            ...actionBtn,
                            background: "red",
                            marginLeft: "8px",
                          }}
                          onClick={() =>
                            updateStatus(booking._id, "Rejected")
                          }
                        >
                          Reject
                        </button>

                        <button
                          style={{
                            ...actionBtn,
                            background: "#555",
                            marginLeft: "8px",
                          }}
                          onClick={() =>
                            deleteBooking(booking._id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ✅ Contact Button UNDER the table */}
            <div style={bottomSection}>
              <button
                style={contactBtn}
                onClick={() =>
                  window.location.href = "/admin-contacts"
                }
              >
                Contact Messages
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ✅ STYLES */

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
  paddingTop: "80px",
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
};

const actionBtn = {
  padding: "6px 12px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  color: "white",
};

const topBar = {
  display: "flex",
  justifyContent: "flex-end",
  marginBottom: "20px",
};

const logoutBtn = {
  padding: "8px 16px",
  background: "#c59d5f",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

const bottomSection = {
  marginTop: "40px",
  display: "flex",
  justifyContent: "center",
};

const contactBtn = {
  padding: "18px 90px",
  background: "#c59d5f",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "20px",
  fontWeight: "600",
  
};

const noData = {
  textAlign: "center",
  fontSize: "18px",
  opacity: 0.7,
};

export default Admin;