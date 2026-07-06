// ======================================
// دليل وحدات الرعاية الصحية لكبار السن
// الإدارة الصحية ببنها
// ======================================

const units = [

    {
        name: "وحدة صحة الأسرة بمرصفا",
        image: "images/marsafa.jpg",
        address: "قرية مرصفا",
        map: "https://maps.app.goo.gl/UdgC6RJQexd3NQ598"
    },

    {
        name: "وحدة صحة الأسرة بكفر عطالله",
        image: "images/kafr-atallah.jpg",
        address: "قرية كفر عطالله",
        map: "https://maps.app.goo.gl/SppafyQ3wrVpeWxj9?g_st=ac"
    },

    {
        name: "وحدة صحة الأسرة بميت السباع",
        image: "images/meet-elsabaa.jpg",
        address: "قرية ميت السباع",
        map: "https://maps.app.goo.gl/JRQsQhCyUzaSwsBg8"
    },

    {
        name: "وحدة صحة الأسرة بشبلنجة",
        image: "images/shblanga.jpg",
        address: "قرية شبلنجة",
        map: "https://maps.app.goo.gl/bLBuCMehqP9jHu7u8?g_st=ac"
    },

    {
        name: "وحدة صحة الأسرة بميت راضي",
        image: "images/meet-rady.jpg",
        address: "قرية ميت راضي",
        map: "https://maps.app.goo.gl/mHGGcgabtuR7iHSb9"
    },

    {
        name: "وحدة صحة الأسرة ببقيرة",
        image: "images/baqira.jpg",
        address: "قرية بقيرة",
        map: "https://maps.app.goo.gl/mpbJupmV3xXEej17A?g_st=ac"
    },

    {
        name: "وحدة صحة الأسرة بدجوى",
        image: "images/dagwa.jpg",
        address: "قرية دجوى",
        map: "https://maps.app.goo.gl/aFnMwFEt9k2mVXHi8?g_st=ac"
    }

];

//==========================================

const cards = document.getElementById("cards");

units.forEach(unit => {

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `

        <img src="${unit.image}" alt="${unit.name}">

        <div class="card-content">

            <h3>${unit.name}</h3>

            <p>
                <i class="fa-solid fa-location-dot"></i>
                ${unit.address}
            </p>

            <a href="${unit.map}" target="_blank" class="btn">
                <i class="fa-solid fa-map-location-dot"></i>
                <i class="fa-solid fa-location-dot"></i>
فتح الموقع على خرائط Google
            </a>

        </div>

    `;

    cards.appendChild(card);

});