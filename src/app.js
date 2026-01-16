let search = document.getElementById("search");

document.getElementById("btn").addEventListener("click", () => {

    fetch(`https://restcountries.com/v3.1/name/${search.value}`)
        .then(res => {
            if (!res.ok) {
                throw new Error("Country not found");
            }
            return res.json();
        })
        .then(data => {
            console.log(data)

            const [{
                name: { common },
                flags: { png },
                capital,
                region,
                population
            }] = data;

            document.getElementById("card").innerHTML = `
        <div class="bg-red-600 rounded-3xl text-white p-4 w-full sm:w-[300px]">
          <img src="${png}" class="w-full h-48 object-cover">
          <h1 class="text-xl font-bold mt-2">${common}</h1>
          <h1> 🏛  capital : ${capital}</h1>
          <p>🌍 Region: ${region}</p>
          <p>Population: ${population.toLocaleString()}</p>
        </div>
      `;
        })
        .catch(err => {
            alert(err.message);
            console.log(err);
        });

});
