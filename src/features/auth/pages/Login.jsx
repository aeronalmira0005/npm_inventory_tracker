import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "@/lib/api";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await apiFetch("/token/", {
      method: "POST",
      body: JSON.stringify(form),
    });

    login(data);
  };

  return (



  <div class="container d-flex align-items-center justify-content-center" style={{width: '100vw', minHeight: '100vh', textAlign: "center"}}>
    <div class="container justify-content-center p-3" style={{height: "50vh", minHeight: "350px", width: "25vw", minWidth: "250px", border: "2px solid gray", borderRadius: "20px"}}>
        <div class="container d-flex align-items-center justify-content-center" style={{width: "100%", minHeight: "100%", textAlign: "center"}}>
            <div class="container justify-content-center p-3">
                <h2 >LOGIN</h2>
                <form onSubmit={handleSubmit} className="space-y-2">
                  <input
                    class="form-control mt-3 login-input" minlength="5" type="text" name="username" placeholder="Username" aria-label="Username" required
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                  />
                  <input
                    class="form-control mt-2 login-input" minlength ="5" type="password" name="password" placeholder="Password" aria-label="Password" required
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button class="btn btn-primary mt-3">Login</button>
                </form>
            </div>
        </div> 
    </div>
  </div>
  );
}