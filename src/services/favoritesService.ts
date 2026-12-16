
import {
  get,
  ref,
  set,
  remove,
} from "firebase/database";

import { database } from "./firebase";

export async function getFavorites(userId: string): Promise<string[]> {
  const favoritesRef = ref(database, `users/${userId}/favorites`);
  const snapshot = await get(favoritesRef);

  if (!snapshot.exists()) {
    return [];
  }

  return Object.keys(snapshot.val());
}

export async function addFavorite(
  userId: string,
  teacherId: string
): Promise<void> {
  const favoriteRef = ref(
    database,
    `users/${userId}/favorites/${teacherId}`
  );

  await set(favoriteRef, true);
}

export async function removeFavorite(
  userId: string,
  teacherId: string
): Promise<void> {
  const favoriteRef = ref(
    database,
    `users/${userId}/favorites/${teacherId}`
  );

  await remove(favoriteRef);
}
