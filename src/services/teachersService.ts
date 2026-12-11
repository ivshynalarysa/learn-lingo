
import {
  get,
  ref,
  query,
  orderByKey,
  limitToFirst,
  startAfter,
} from "firebase/database";

import { database } from "./firebase";
import type { Teacher } from "../types/teacher";

interface TeachersResponse {
  teachers: Teacher[];
  lastKey: string | null;
}

export async function getTeachers(
  pageSize: number = 4,
  lastKey: string | null = null
): Promise<TeachersResponse> {
  const teachersRef = ref(database, "teachers");

  let teachersQuery;

  if (lastKey) {
    teachersQuery = query(
      teachersRef,
      orderByKey(),
      startAfter(lastKey),
      limitToFirst(pageSize)
    );
  } else {
    teachersQuery = query(
      teachersRef,
      orderByKey(),
      limitToFirst(pageSize)
    );
  }

  const snapshot = await get(teachersQuery);

  if (!snapshot.exists()) {
    return {
      teachers: [],
      lastKey: null,
    };
  }

  const teachers: Teacher[] = [];

  snapshot.forEach(function (childSnapshot) {
    teachers.push({
      id: childSnapshot.key as string,
      ...childSnapshot.val(),
    });
  });

  return {
    teachers,
    lastKey: teachers[teachers.length - 1]?.id ?? null,
  };
}
