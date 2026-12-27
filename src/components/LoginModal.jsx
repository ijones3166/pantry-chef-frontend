import React, { useState } from "react";
import { ChefHat, Loader, Clock, LogOut } from "lucide-react";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";

const APPROVED_ALLOWLIST = [
  "ishon.jones@gmail.com"
];

function LoginModal({ onLogin, appId = "pantry-chef" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingUser, setPendingUser] = useState(null);

  const auth = getAuth();
  const db = getFirestore();

  const checkAccessOrQueue = async (user) => {
    const userEmail = (user?.email || "").trim().toLowerCase();

    // Hardcoded admin/founder bypass (cannot be overwritten from client)
    if (APPROVED_ALLOWLIST.includes(userEmail)) {
      onLogin();
      return;
    }

    const waitlistRef = doc(db, "artifacts", appId, "public", "data", "waitlist", user.uid);
    const snap = await getDoc(waitlistRef);

    if (snap.exists() && snap.data()?.status === "approved") {
      onLogin();
      return;
    }

    if (!snap.exists()) {
      await setDoc(waitlistRef, {
        uid: user.uid,
        email: userEmail,
        displayName: user.displayName || userEmail.split("@")[0] || "Chef",
        status: "pending",
        requestedAt: serverTimestamp()
      });
    }

    setPendingUser({
      email: userEmail,
      name: user.displayName || userEmail.split("@")[0] || "Chef"
    });
  };

  const handleGoogleLogin = async () => {
    if (!auth) return alert("Firebase not connected.");
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      
      // Back to popup, no more 404 redirect loops!
      const cred = await signInWithPopup(auth, provider);
      await checkAccessOrQueue(cred.user);
      
    } catch (err) {
      console.error("Google Auth Error:", err);
      alert(err.message);
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!auth) return alert("Firebase not connected.");
    if (!email || !password) return;
    try {
      setLoading(true);
      const cred = isRegistering
        ? await createUserWithEmailAndPassword(auth, email, password)
        : await signInWithEmailAndPassword(auth, email, password);
      await checkAccessOrQueue(cred.user);
    } catch (err) {
      console.error("Email Auth Error:", err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (pendingUser) {
    return (
      <div className="fixed inset-0 bg-black/70 z-[100] flex items-end sm:items-center justify-center p-4 animate-in fade-in">
        <div className="bg-white dark:bg-[#161618] border border-stone-200 dark:border-zinc-800 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-full flex items-center justify-center mx-auto">
            <Clock className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-black text-stone-900 dark:text-zinc-100">
              You Are in the Waiting Room
            </h2>
            <p className="text-sm text-stone-500 dark:text-zinc-400 leading-relaxed">
              Thanks, <span className="font-bold text-stone-700 dark:text-zinc-200">{pendingUser.name}</span>. PantryChef is currently onboarding beta testers in small batches so household inventory sync stays rock solid.
            </p>
            <p className="text-xs text-stone-400 dark:text-zinc-500">
              We logged <span className="font-mono text-stone-600 dark:text-zinc-300">{pendingUser.email}</span> as pending approval. You will get access as soon as an admin approves your account.
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              await signOut(auth);
              setPendingUser(null);
            }}
            className="w-full py-3 bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-700 dark:text-zinc-200 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-[100] flex items-end sm:items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white dark:bg-[#161618] border border-stone-200 dark:border-zinc-800 w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom">
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <ChefHat className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-2xl font-black text-stone-900 dark:text-zinc-100 mb-2">
            {isRegistering ? "Create Free Account" : "Welcome Back"}
          </h2>
          <p className="text-sm text-stone-500 dark:text-zinc-400 mb-6">
            PantryChef syncs your household inventory across devices. Free access requires an account.
          </p>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-3 mb-4 bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-stone-700 dark:text-zinc-200 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-stone-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            Continue with Google
          </button>

          <div className="relative flex py-2 items-center mb-4">
            <div className="flex-grow border-t border-stone-200 dark:border-zinc-800"></div>
            <span className="flex-shrink mx-4 text-stone-400 dark:text-zinc-500 text-[10px] uppercase font-bold">Or email</span>
            <div className="flex-grow border-t border-stone-200 dark:border-zinc-800"></div>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-3">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-stone-900 dark:text-zinc-100 rounded-xl text-sm outline-none focus:border-emerald-600 dark:focus:border-emerald-500 transition-colors"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-stone-50 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-stone-900 dark:text-zinc-100 rounded-xl text-sm outline-none focus:border-emerald-600 dark:focus:border-emerald-500 transition-colors"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? <Loader className="w-4 h-4 animate-spin" /> : (isRegistering ? "Sign Up" : "Sign In")}
            </button>
          </form>

          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-xs text-emerald-700 dark:text-emerald-400 font-bold mt-4 hover:underline cursor-pointer"
          >
            {isRegistering ? "Already have an account? Sign In" : "Need an account? Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}


export default LoginModal;