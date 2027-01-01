const searchInput = document.getElementById("menuSearch");

if (searchInput) {
    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();

        const products = document.querySelectorAll(".menu-card");

        products.forEach(function (product) {

            const productName = product.textContent.toLowerCase();

            if (productName.includes(searchValue)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });
    });
}