"use client";

export default function ErrorMeal({ error }) {
  console.log("error", error);
  return (
    <main className="error">
      <h1>An error occurred</h1>
      <p>{error.message}</p>
    </main>
  );
}
