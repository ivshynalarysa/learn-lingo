
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  type User,
} from "firebase/auth";

import { auth } from "./firebase";

// Реєстрація користувача
export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(userCredential.user, {
    displayName: name,
  });

  return userCredential.user;
}

// Вхід користувача
export async function loginUser(
  email: string,
  password: string
) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return userCredential.user;
}

// Вихід користувача
export async function logoutUser() {
  await signOut(auth);
}

// Перевірка стану авторизації
export function observeAuthState(
  callback: (user: User | null) => void
) {
  return onAuthStateChanged(auth, callback);
}
