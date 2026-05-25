import { useEffect, useState } from "react";

function App() {
  const API_KEY = "PASTE_YOUR_API_KEY_HERE";

  const [dog, setDog] = useState(null);
  const [breeds, setBreeds] = useState([]);
  const [selectedBreed, setSelectedBreed] = useState("");

  // Pobierz listę ras
  useEffect(() => {
    fetch("https://api.thedogapi.com/v1/breeds", {
      headers: { "x-api-key": API_KEY }
    })
      .then(res => res.json())
      .then(data => setBreeds(data));
  }, []);

  // Pobierz losowego psa
  const getDog = (breedId = "") => {
    let url = "https://api.thedogapi.com/v1/images/search";

    if (breedId) {
      url += `?breed_ids=${breedId}`;
    }

    fetch(url, {
      headers: { "x-api-key": API_KEY }
    })
      .then(res => res.json())
      .then(data => setDog(data[0]));
  };

  // startowy pies
  useEffect(() => {
    getDog();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🐶 Dog Browser App</h1>

      <select
        onChange={(e) => {
          setSelectedBreed(e.target.value);
          getDog(e.target.value);
        }}
      >
        <option value="">Random breed</option>
        {breeds.map((breed) => (
          <option key={breed.id} value={breed.id}>
            {breed.name}
          </option>
        ))}
      </select>

      <br /><br />

      {dog && (
        <div>
          <img
            src={dog.url}
            alt="dog"
            style={{ width: "400px", borderRadius: "10px" }}
          />
          <h3>
            {dog.breeds && dog.breeds[0]
              ? dog.breeds[0].name
              : "Unknown breed"}
          </h3>
        </div>
      )}

      <button
        onClick={() => getDog(selectedBreed)}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        🔄 New Dog
      </button>
    </div>
  );
}

export default App;
