import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function FootballStatsApp() {
  const [stats, setStats] = useState({
    teamA: {},
    teamB: {},
  });

  const [categories, setCategories] = useState(["Skott", "Skott på mål", "Hörnor", "Frisparkar"]);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    setStats((prev) => ({
      teamA: categories.reduce((acc, key) => ({ ...acc, [key]: prev.teamA[key] ?? 0 }), {}),
      teamB: categories.reduce((acc, key) => ({ ...acc, [key]: prev.teamB[key] ?? 0 }), {}),
    }));
  }, [categories]);

  const increment = (team, key) => {
    setStats((prev) => ({
      ...prev,
      [team]: { ...prev[team], [key]: (prev[team][key] ?? 0) + 1 },
    }));
  };

  const decrement = (team, key) => {
    setStats((prev) => ({
      ...prev,
      [team]: { ...prev[team], [key]: Math.max(0, (prev[team][key] ?? 0) - 1) },
    }));
  };

  const startAddCategory = () => {
    setAddingCategory(true);
    setNewCategory("");
  };

  const confirmAddCategory = () => {
    const k = newCategory.trim();
    if (!k) {
      setAddingCategory(false);
      return;
    }
    const exists = categories.some((c) => c.toLowerCase() === k.toLowerCase());
    if (exists) {
      setAddingCategory(false);
      return;
    }
    setCategories((prev) => [...prev, k]);
    setAddingCategory(false);
    setNewCategory("");
  };

  const removeCategory = (category) => {
    setCategories((prev) => prev.filter((c) => c !== category));
  };

  const formatLabel = (key) => key;

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center">⚽ Fotbollsstatistik</h1>

      {/* Top Header for Home and Away */}
      <div className="flex justify-between w-full max-w-3xl mb-4 px-4">
        <p className="w-1/3 text-center text-lg md:text-xl font-bold">HEMMA</p>
        <p className="w-1/3 text-center"></p>
        <p className="w-1/3 text-center text-lg md:text-xl font-bold">BORTA</p>
      </div>

      <div className="flex flex-col gap-6 w-full max-w-3xl">
        {categories.map((key) => (
          <Card key={key} className="shadow-md rounded-xl">
            <CardContent className="flex flex-col p-4">
              <div className="flex justify-between items-center">
                {/* Team A */}
                <div className="flex flex-col items-center w-1/3">
                  <p className="text-3xl md:text-4xl font-bold mb-3">{stats.teamA[key] ?? 0}</p>
                  <div className="flex gap-2">
                    <Button
                      size="lg"
                      className="px-6 py-3 text-2xl"
                      onClick={() => increment("teamA", key)}
                    >
                      +
                    </Button>
                    <Button
                      size="lg"
                      className="px-6 py-3 text-2xl"
                      onClick={() => decrement("teamA", key)}
                      variant="outline"
                    >
                      -
                    </Button>
                  </div>
                </div>

                {/* Label */}
                <div className="w-1/3 text-center">
                  <p className="text-base md:text-lg font-bold">
                    {formatLabel(key)}
                  </p>
                  <Button
                    size="sm"
                    className="mt-2 text-xs"
                    variant="destructive"
                    onClick={() => removeCategory(key)}
                  >
                    Ta bort
                  </Button>
                </div>

                {/* Team B */}
                <div className="flex flex-col items-center w-1/3">
                  <p className="text-3xl md:text-4xl font-bold mb-3">{stats.teamB[key] ?? 0}</p>
                  <div className="flex gap-2">
                    <Button
                      size="lg"
                      className="px-6 py-3 text-2xl"
                      onClick={() => increment("teamB", key)}
                    >
                      +
                    </Button>
                    <Button
                      size="lg"
                      className="px-6 py-3 text-2xl"
                      onClick={() => decrement("teamB", key)}
                      variant="outline"
                    >
                      -
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Category */}
      <div className="mt-6 w-full max-w-3xl px-4">
        {!addingCategory ? (
          <Button onClick={startAddCategory} className="w-full px-6 py-3 text-lg">
            ➕ Lägg till kategori
          </Button>
        ) : (
          <div className="flex gap-2 items-center">
            <Input
              autoFocus
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") confirmAddCategory();
                if (e.key === "Escape") setAddingCategory(false);
              }}
              placeholder="t.ex. Gula kort"
              className="flex-1"
            />
            <Button onClick={confirmAddCategory} className="px-4 py-3">Lägg till</Button>
            <Button variant="outline" onClick={() => setAddingCategory(false)} className="px-4 py-3">
              Avbryt
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}