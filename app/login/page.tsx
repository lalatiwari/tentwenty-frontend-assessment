"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const LoginPage = () => {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // PAGE REFRESH PAR SESSION REMOVE
  useEffect(() => {

    sessionStorage.removeItem("isLoggedIn");

  }, []);

  const handleLogin = (e: React.FormEvent) => {

    e.preventDefault();

    // EMPTY VALIDATION
    if (!email || !password) {

      setError("Please fill all fields");
      return;
    }

    // DUMMY LOGIN CHECK
    if (
      email === "admin@example.com" &&
      password === "123456"
    ) {

      sessionStorage.setItem("isLoggedIn", "true");

      router.push("/dashboard");

    } else {

      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* LEFT SIDE */}
      <div className="flex items-center justify-center bg-white px-6">

        <div className="w-full max-w-md">

          <h1 className="text-4xl font-bold mb-10">
            Welcome back
          </h1>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >

            <div>

              <label className="text-sm text-gray-600">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full border mt-2 rounded-lg px-4 py-3 outline-none"
              />

            </div>

            <div>

              <label className="text-sm text-gray-600">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="123456"
                className="w-full border mt-2 rounded-lg px-4 py-3 outline-none"
              />

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-3 rounded-lg font-semibold"
            >
              Sign In
            </button>

            {/* DUMMY LOGIN INFO */}
            <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-600">

              <p className="font-semibold mb-2">
                Demo Credentials
              </p>

              <p>Email: admin@example.com</p>
              <p>Password: 123456</p>

            </div>

          </form>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex bg-blue-600 text-white items-center justify-center px-16">

        <div>

          <h1 className="text-6xl font-bold mb-6">
            ticktock
          </h1>

          <p className="text-lg leading-8 text-blue-100">
            Introducing ticktock, our cutting-edge timesheet web application designed to help you manage employee work hours.
          </p>

        </div>

      </div>

    </div>
  );
};

export default LoginPage;