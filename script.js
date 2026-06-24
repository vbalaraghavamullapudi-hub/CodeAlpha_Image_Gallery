const galleryData=[
    { name: "LORD BRAHMA", description: "Brahma is the creator god in Hinduism, responsible for the creation of the universe and all living beings.", image: "images/brahma.jpg" },
    { name: "GODDESS SARASWATHI", description: "Saraswati is the goddess of knowledge, music, art, and wisdom in Hinduism.", image: "images/saraswaati.jpg" },
    { name: "LORD VISHNU", description: "Vishnu is the preserver god in Hinduism, responsible for the preservation of the universe and all living beings.", image: "images/vishnu.jpg" },
    { name: "GODDESS LAKSHMI", description: "Lakshmi is the goddess of wealth, prosperity, and fortune in Hinduism.", image: "images/lakshmi.jpg" },
    { name: "LORD SHIVA", description: "Shiva is the destroyer god in Hinduism, responsible for the destruction of the universe and all living beings.", image: "images/shiva.jpg" },
    { name: "GODDESS DURGA", description: "Durga is the goddess of power, strength, and protection in Hinduism.", image: "images/durga.jpg" },
    { name: "LORD GANESHA", description: "Ganesha is the remover of obstacles and the god of new beginnings in Hinduism.", image: "images/gnesh.jpg" },
    { name: "LORD KARTHIKEYA", description: "Karthikeya is the god of war and victory in Hinduism, often depicted as a youthful and brave warrior.", image: "images/karthikeya.jpg" },
    { name: "LORD HANUMAN", description: "Hanuman is a monkey god and a central figure in the Hindu epic Ramayana, known for his devotion, strength, and loyalty.", image: "images/hanuman.jpg" },
    { name: "LORD GARUDA", description: "Garuda is a divine bird-like creature and the mount of Lord Vishnu in Hinduism, symbolizing strength, speed, and loyalty.", image: "images/garuda.jpg" },
    { name: "GODDESS NAGESWARI", description: "Nageswari is the goddess of serpents and is associated with fertility, protection, and the underworld in Hinduism.", image: "images/naga.jpg" },
    { name: "LORD NANDI", description: "Nandi is the sacred bull and the vehicle of Lord Shiva in Hinduism, symbolizing strength, devotion, and righteousness.", image: "images/nandi.jpg" },
];
let currentIndex = 0;

function openLightbox(index){
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    updateLightbox();
}

function updateLightbox(){
    const data = galleryData[currentIndex];
    const img = document.getElementById("lightbox-img");
    img.src = data.image;
    img.alt = data.name;
    document.getElementById("god-name").innerText = data.name;
    document.getElementById("god-description").innerText = data.description;
}

function closeLightbox(){
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction){

    currentIndex += direction;

    if(currentIndex < 0){
        currentIndex = galleryData.length - 1;
    }

    if(currentIndex >= galleryData.length){
        currentIndex = 0;
    }

    updateLightbox();
}

function filterSelection(category){
    const items = document.querySelectorAll(".image");
    items.forEach(item => {
        if(category === "all"){
            item.style.display = "block";
        } else {
            item.style.display = item.classList.contains(category) ? "block" : "none";
        }
    });
}