import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Home() {
  const [tickets, setTickets] = useState([]);
  const [newTicket, setNewTicket] = useState({ title: "", description: "" });
  const [adminMode, setAdminMode] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [adminAccessGranted, setAdminAccessGranted] = useState(false);

  useEffect(() => {
    const savedAdminAccess = localStorage.getItem("adminAccessGranted");
    if (savedAdminAccess === "true") setAdminAccessGranted(true);
    fetchTickets();
  }, []);

  useEffect(() => {
    localStorage.setItem("adminAccessGranted", adminAccessGranted);
  }, [adminAccessGranted]);

  async function fetchTickets() {
    try {
      const { data, error } = await supabase
        .from("tickets")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      setTickets(data || []);
    } catch (err) {
      console.error("Error loading tickets:", err.message);
    }
  }

  async function addTicket() {
    if (!newTicket.title || !newTicket.description) {
      alert("Please enter title and description.");
      return;
    }
    try {
      const payload = { ...newTicket, created_by: "anonymous" };
      const { data, error } = await supabase.from("tickets").insert([payload]).select();
      if (error) throw error;
      setNewTicket({ title: "", description: "" });
      fetchTickets();
    } catch (err) {
      alert("Error creating ticket: " + err.message);
    }
  }

  function handleAdminLogin() {
    const pwd = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || "";
    if (!pwd) {
      alert("No admin password set in environment variables.");
      return;
    }
    if (adminCode === pwd) {
      setAdminAccessGranted(true);
      setAdminCode("");
    } else {
      alert("Invalid admin code");
    }
  }

  async function updateTicket(id, updates) {
    try {
      const { data, error } = await supabase.from("tickets").update(updates).eq("id", id).select();
      if (error) throw error;
      fetchTickets();
    } catch (err) {
      alert("Error updating ticket: " + err.message);
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Team Ticket System</h1>
        <div>
          {!adminAccessGranted ? (
            <>
              <input className="input" type="password" placeholder="Enter admin code" value={adminCode} onChange={(e)=>setAdminCode(e.target.value)} style={{width:200, marginRight:8}} />
              <button className="button" onClick={handleAdminLogin}>Admin Login</button>
            </>
          ) : (
            <>
              <button className="button" onClick={()=>setAdminMode(!adminMode)} style={{marginRight:8}}>{adminMode ? "Switch to User Mode" : "Switch to Admin Mode"}</button>
              <button className="button" onClick={()=>{ setAdminAccessGranted(false); localStorage.removeItem("adminAccessGranted");}}>Logout</button>
            </>
          )}
        </div>
      </div>

      <div className="card" style={{marginBottom:12}}>
        <h3>Submit a Ticket</h3>
        <div style={{marginTop:8}}>
          <input className="input" placeholder="Title" value={newTicket.title} onChange={(e)=>setNewTicket({...newTicket, title:e.target.value})} />
        </div>
        <div style={{marginTop:8}}>
          <textarea className="input" placeholder="Description" rows={4} value={newTicket.description} onChange={(e)=>setNewTicket({...newTicket, description:e.target.value})} />
        </div>
        <div style={{marginTop:8}}>
          <button className="button" onClick={addTicket}>Submit Ticket</button>
        </div>
      </div>

      <div>
        <h2>Tickets</h2>
        {tickets.length===0 && <p className="small">No tickets yet.</p>}
        {tickets.map(t=>{
          return (
            <div key={t.id} className="card ticket">
              <h3>{t.title}</h3>
              <p className="small">{t.description}</p>
              <p className="small">Status: {t.status}</p>
              <p className="small">By: {t.created_by}</p>
              {adminMode && (
                <div style={{marginTop:8}}>
                  <select className="input" value={t.status} onChange={(e)=>updateTicket(t.id, {status: e.target.value})}>
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Closed</option>
                  </select>
                  <div style={{marginTop:8}}>
                    <textarea className="input" placeholder="Response" rows={3} defaultValue={t.response || ""} onBlur={(e)=>updateTicket(t.id, {response: e.target.value})} />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}