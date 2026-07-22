"use client";

import { useState } from "react";
import Link from "next/link";
import { TextField } from "@mui/material";
import { FcGoogle } from "react-icons/fc";

import { auth, db } from "@/config/firebase.config";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import {
  doc,
  setDoc,
} from "firebase/firestore";

import { useRouter } from "next/navigation";

import toast, { Toaster } from "react-hot-toast";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const router = useRouter();

  const handleSignUp = async (e) => {
  e.preventDefault();

  // Check if all fields are filled
  if (!name || !email || !password || !confirmPassword) {
    toast.error("Please fill in all fields");
    return;
  }

  // Check if passwords match
  if (password !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {
    // Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    // Save the user's name in Firebase Auth
    await updateProfile(user, {
      displayName: name,
    });

    // Save user information in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      fullName: name,
      email: email,
      createdAt: new Date().toISOString(),
    });

    toast.success("Account created successfully!");

    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);

  } catch (error) {
    toast.error(error.message);
  }
};

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <Toaster position="top-center" />

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center text-emerald-600 font-serif">
          SmartSave
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Create your free account
        </p>

        <form onSubmit={handleSignUp} className="space-y-4 mt-8">

          <TextField
            label="Full Name"
            fullWidth
            size="small"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Email"
            fullWidth
            size="small"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            fullWidth
            size="small"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <TextField
            label="Confirm Password"
            fullWidth
            size="small"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition"
          >
            Create Account
          </button>

        </form>

        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-gray-500">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <button
          className="w-full border border-gray-300 rounded-lg py-3 flex items-center justify-center gap-3 hover:bg-gray-50 transition"
        >
          <FcGoogle className="text-2xl" />
          Continue with Google
        </button>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="text-emerald-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>
    </main>
  );
};