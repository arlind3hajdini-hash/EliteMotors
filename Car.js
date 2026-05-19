const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function () {

    document.getElementById("cars").scrollIntoView({
        behavior: "smooth"
    });

});

const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function () {

    document.getElementById("contactInfo").innerHTML =
        "📞 Phone: +383 44 123 456 <br> 📧 Email: info@elitemotors.com";

});


function showDetails(idOfCarDetails){

    const details = document.getElementById(idOfCarDetails);

    if(details.style.display === "none" || details.style.display ===""){

        details.style.display = "block";

    }else{

        details.style.display = "none";

    }

}