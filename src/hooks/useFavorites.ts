import { useEffect, useState } from "react";

import { useAuth } from "./useAuth";
import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/favoritesService";

export function useFavorites() {
  const { user } = useAuth();

  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      let isActive = true;

      async function fetchFavorites() {
        if (!user) {
          setFavorites([]);
          setIsLoading(false);
          return;
        }

        try {
          setIsLoading(true);

          const favoriteIds = await getFavorites(user.uid);

          if (isActive) {
            setFavorites(favoriteIds);
          }
        } catch (error) {
          console.error("Error fetching favorites:", error);
        } finally {
          if (isActive) {
            setIsLoading(false);
          }
        }
      }

      fetchFavorites();

      return function () {
        isActive = false;
      };
    },
    [user],
  );

  async function toggleFavorite(teacherId: string) {
    if (!user) {
      return false;
    }

    const isFavorite = favorites.includes(teacherId);

    try {
      if (isFavorite) {
        await removeFavorite(user.uid, teacherId);

        setFavorites(function (prevFavorites) {
          return prevFavorites.filter(function (id) {
            return id !== teacherId;
          });
        });
      } else {
        await addFavorite(user.uid, teacherId);

        setFavorites(function (prevFavorites) {
          return [...prevFavorites, teacherId];
        });
      }

      return true;
    } catch (error) {
      console.error("Error updating favorites:", error);
      return false;
    }
  }

  function isFavorite(teacherId: string) {
    return favorites.includes(teacherId);
  }

  return {
    favorites,
    isLoading,
    isFavorite,
    toggleFavorite,
  };
}
