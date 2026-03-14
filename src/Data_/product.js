
import sauvage from '../assets/sauvage.webp'
import fogg from '../assets/fogg.jpg'
import teddy from '../assets/images/Gift-items/teddy-brown.webp'
import photo_frame from '../assets/images/Gift-items/Photo_Frame.webp'
import greetingCard from '../assets/images/Gift-items/Greeting-Card.avif'
import flower_bouquet from '../assets/images/Gift-items/Flower_Bouquet.jpg'
import Gift_Hamper from '../assets/images/Gift-items/Gift_Hamper.webp'
import hometara from '../assets/images/Gift-items/Hometara.webp'
import fedget_box from '../assets/images/Gift-items/fidget_box.webp'
import holder_box from '../assets/images/Gift-items/holder_box.webp'
import hajj from '../assets/images/Gift-items/hajj.webp'
import cactus from '../assets/images/Gift-items/cactus.webp'
import jewellery from '../assets/images/Gift-items/jewellery.webp'
import arabean_dates from '../assets/images/Dates/arabian-dates.webp'
import medjool_Dates from '../assets/images/Dates/medjool_Dates.jpg'
import savafi_dates from '../assets/images/Dates/Safawi_Dates.jpg'
import Urgear_tshirt from '../assets/images/Clothes/UrGear_tshirt.webp'
import royal_tshirt from '../assets/images/Clothes/royal-club.webp'
import men_tshirt from '../assets/images/Clothes/Men_Striped.webp'
import jump_cutes from '../assets/images/Clothes/jump-cuts.webp'

// import women 
import women from '../assets/images/women/women_kurti.webp'
import women_top from '../assets/images/women/Women_top.webp'
import women_saree from '../assets/images/women/women_saree.webp'

// Kids import 
import kids_tshirt from '../assets/images/Kids/kids_tshirt.webp'
import kids_shirt from '../assets/images/Kids/kids-shirt.webp'
import kids_jeans from '../assets/images/Kids/kids_jeans.webp'
import kids_frock from '../assets/images/Kids/kids_frock.webp'
import shoes from '../assets/images/Shoes/shoes.webp'
// HomeMadeSnacks
import bananaChips from '../assets/images/HomeMadeSnack/bananaChips.webp'
import besanLadoo from '../assets/images/HomeMadeSnack/besanLadoo.webp'
import shakkarpara from '../assets/images/HomeMadeSnack/Shakkarpara.webp'
import chivdaMix from '../assets/images/HomeMadeSnack/chivdaMix.webp'
import coconutLadoo from '../assets/images/HomeMadeSnack/coconutLadoo.webp'
import mathri from '../assets/images/HomeMadeSnack/mathri.webp'
import namakPara from '../assets/images/HomeMadeSnack/namakPara.webp'
import tilGudLadoo from '../assets/images/HomeMadeSnack/tilGudLadoo.webp'
import peanutChikki from '../assets/images/HomeMadeSnack/peanutChikki.webp'
import dryFruitLadoo from '../assets/images/HomeMadeSnack/dryFruitLadoo.webp'
const products = [
    {
        id: 1,
        name: "Dior Sauvage",
        price: 4999,
        discount: 20,
        rating: 4.8,
        reviews: 1542,
        category: "perfumes",
        image: sauvage
    },
    {
        id: 2,
        name: "Fogg Fresh",
        price: 399,
        discount: 50,
        rating: 4.1,
        reviews: 892,
        category: "perfumes",
        image: fogg
    },

    /// GIft-Items
    {
        id: 3,
        name: "teddy",
        category: "gift-items",
        price: 499,
        discount: 10,
        rating: 4.6,
        reviews: 325,
        image: teddy,
        description: "Soft teddy bear perfect for gifting",
        stock: 20
    },
    {
        id: 4,
        name: "Photo Frame",
        category: "gift-items",
        price: 299,
        discount: 5,
        rating: 4.3,
        reviews: 189,
        image: photo_frame,
        description: "Wooden photo frame for memories",
        stock: 15
    },
    {
        id: 5,
        name: "Greeting Card",
        category: "gift-items",
        price: 100,
        discount: 10,
        rating: 4.5,
        reviews: 456,
        image: greetingCard,
        description: "Birthday & anniversary greeting card",
        stock: 50
    },
    {
        id: 6,
        name: "Flower Bouquet",
        category: "gift-items",
        price: 699,
        discount: 14,
        rating: 4.7,
        reviews: 234,
        image: flower_bouquet,
        description: "Fresh artificial flower bouquet",
        stock: 10
    },
    {
        id: 7,
        name: "Gift Hamper",
        category: "gift-items",
        price: 1299,
        discount: 25,
        rating: 4.8,
        reviews: 567,
        image: Gift_Hamper,
        description: "Combo gift hamper for special occasions",
        stock: 222
    },
    {
        id: 8,
        name: "Hometara",
        category: "gift-items",
        price: 160,
        discount: 3,
        rating: 4.4,
        reviews: 145,
        image: hometara,
        description: "These Prayer mat are good quality product made of Cotton material. Use is for the purpose of praying. This mat can also be used as Janamaz, Pooja mat, Yoga mat, Meditation mat etc. These are available in attractive designs & colours. You can make your Pooja room brighten by using these prayer mat . Soft Cotton Material for a Comfortable Sitting Posture. These are light-weight, portable, easy to maintain and soft to step on.. If you start using as a floor mat, then you can not use it as a prayer mat.",
        stock: 5
    },
    {
        id: 9,
        name: "Fidget Box for Girls Boys, FunKidz ",
        category: "gift-items",
        price: 499,
        discount: 73,
        rating: 4.2,
        reviews: 678,
        image: fedget_box,
        description: "This set is a great gift for children! It frees busy parents by distracting kids and keeping their hands busy. All pieces in the box have different ways to play.",
        stock: 90
    },
    {
        id: 10,
        name: "CraftOnline Wooden Incense Holder Box ",
        category: "gift-items",
        price: 699,
        discount: 80,
        rating: 4.5,
        reviews: 423,
        image: holder_box,
        description: "Transform your space into a sanctuary of tranquillity with this exquisite wooden incense box. Masterfully crafted from premium wood with intricate lattice work on the lid, this charming box serves as both a practical storage solution and a decorative piece. The hinged design allows smooth opening, revealing a spacious compartment perfect for storing your favourite incense sticks and cones. The rich wooden grain patterns and classic brass fittings add a touch of elegance to any setting",
        stock: 78
    },
    {
        id: 11,
        name: "ASA CRAFT Islamic hajj 3D",
        category: "gift-items",
        price: 299,
        discount: 73,
        rating: 4.6,
        reviews: 289,
        image: hajj,
        description: "3D illusion islamic hajj night lamp with multicolored, this lamp will impress your kids you can surprise gifts for your kids, girls, boys, and friends. this lamp is a perfect display for your bedroom, living room, drawing room, kids' room anywhere you want to use it.",
        stock: 75
    },
    {
        id: 12,
        name: "Dancing cactus Toy",
        category: "gift-items",
        price: 2135,
        discount: 80,
        rating: 4.3,
        reviews: 512,
        image: cactus,
        description: "Perfect gift for your kids or friends. This funny toy will definitely make people who receive it laught! It can record what you say and keep playing.;Dancing Cactus Plush Toys, Toys for Babies Toddlers",
        stock: 100
    },
    {
        id: 13,
        name: "Mohmit Mart Jewellery Gift Set",
        category: "gift-items",
        price: 999,
        discount: 64,
        rating: 4.7,
        reviews: 367,
        image: jewellery,
        description: "Mohmitmart Premium Presents Trendy Jewellery & Hair Accessories Gift Hamper for Girls/Women ✨ Upgrade your style with this fashion jewellery and hair accessories combo – perfect for daily wear, parties, or gifting! This premium hamper includes",
        stock: 15
    },

    // Dates Items
    {
        id: 21,
        name: "  Arabian Dates",
        category: "dates",
        weight: "500g",
        price: 1200,
        discount: 70,
        rating: 4.7,
        reviews: 445,
        stock: 50,
        image: arabean_dates,
        description: "Premium Ajwa khajur, soft & healthy"
    },
    {
        id: 22,
        name: " Medjool Dates",
        category: "dates",
        weight: "1kg",
        price: 1800,
        discount: 85,
        rating: 4.9,
        reviews: 823,
        stock: 30,
        image: medjool_Dates,
        description: "Large & juicy Medjool khajur"
    },
    {
        id: 23,
        name: " Safawi Dates",
        category: "dates",
        weight: "500g",
        price: 900,
        discount: 35,
        rating: 4.6,
        reviews: 534,
        stock: 80,
        image: savafi_dates,
        description: "Daily use Safawi khajur"
    },



    //  ******************  MEN CLOTHES     **********************************


    {

        id: 24,
        name: "Men Cotton T-Shirt",
        category: "clothes",
        gender: "men",
        size: "M, L, XL",
        price: 799,
        discount: 30,
        rating: 4.4,
        reviews: 320,
        stock: 120,
        bestSeller: true,
        image: Urgear_tshirt,
        description: "Soft cotton t-shirt for daily wear"
    },
    {
        id: 25,
        name: "Men Casual Shirt",
        category: "clothes",
        gender: "men",
        size: "M, L, XL, XXL",
        price: 999,
        discount: 70,
        rating: 4.5,
        reviews: 410,
        stock: 90,
        bestSeller: true,
        image: royal_tshirt,
        description: "Stylish casual shirt for office and outings"
    },
    {
        id: 26,
        name: "Men Denim Jeans",
        category: "clothes",
        gender: "men",
        size: "30, 32, 34, 36",
        price: 999,
        discount: 60,
        rating: 4.3,
        reviews: 290,
        stock: 60,
        bestSeller: true,
        image: men_tshirt,
        description: "Regular fit stretchable denim jeans"
    },
    {
        id: 27,
        name: "Men Denim Jeans",
        category: "clothes",
        gender: "men",
        size: "30, 32, 34, 36",
        price: 1999,
        discount: 72,
        rating: 4.3,
        reviews: 290,
        stock: 60,
        bestSeller: true,
        image: jump_cutes,
        description: "Regular fit stretchable denim jeans"
    },

    // // WOMEN CLOTHES
    {
        id: 28,
        name: "Women Kurti",
        category: "clothes",
        gender: "women",
        size: "S, M, L, XL",
        price: 1599,
        discount: 35,
        rating: 4.6,
        reviews: 560,
        stock: 70,
        image: women,
        description: "Elegant cotton kurti for daily and festive wear"
    },
    {
        id: 29,
        name: "Women Top",
        category: "clothes",
        gender: "women",
        size: "S, M, L",
        price: 999,
        discount: 30,
        rating: 4.4,
        reviews: 340,
        stock: 85,
        image: women_top,
        description: "Trendy top with modern design"
    },
    {
        id: 30,
        name: "Women Saree",
        category: "clothes",
        gender: "women",
        size: "Free Size",
        price: 2499,
        discount: 45,
        rating: 4.7,
        reviews: 680,
        stock: 50,
        image: women_saree,
        description: "Traditional saree with premium fabric"
    },
    // KIDS CLOTHES
    {
        id: 31,
        name: "Kids Cotton T-Shirt",
        category: "clothes",
        gender: "kids",
        ageGroup: "3-5 Years",
        size: "S, M",
        price: 599,
        discount: 25,
        rating: 4.5,
        reviews: 210,
        stock: 100,
        image: kids_tshirt,
        description: "Soft cotton t-shirt for kids daily wear"
    },
    {
        id: 32,
        name: "Kids Casual Shirt",
        category: "clothes",
        gender: "kids",
        ageGroup: "6-8 Years",
        size: "M, L",
        price: 799,
        discount: 30,
        rating: 4.4,
        reviews: 180,
        stock: 75,
        image: kids_shirt,
        description: "Comfortable casual shirt for kids"
    },
    {
        id: 33,
        name: "Kids Jeans",
        category: "clothes",
        gender: "kids",
        ageGroup: "6-10 Years",
        size: "M, L, XL",
        price: 999,
        discount: 20,
        rating: 4.3,
        reviews: 160,
        stock: 65,
        image: kids_jeans,
        description: "Durable denim jeans for kids"
    },
    {
        id: 34,
        name: "Kids Frock",
        category: "clothes",
        gender: "kids",
        ageGroup: "2-4 Years",
        size: "S, M",
        price: 1199,
        discount: 35,
        rating: 4.6,
        reviews: 240,
        stock: 55,
        image: kids_frock,
        description: "Beautiful frock for kids special occasions"
    },
    {

        id: 35,
        name: "RED TAPE",
        category: "shoes",
        gender: "men",
        size: 8,
        price: 6799,
        discount: 80,
        rating: 4.4,
        reviews: 320,
        stock: 120,
        justforyou: true,
        image: shoes,
        description: "Athleisure Shoes for Men"
    },


    ////////////// HOMEMADESNACK////////////////////////////////////////////
    // #################################@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

    {
        id: 36,
        name: "Banana Chips",
        category: "homeMadeSnacks",
        price: 120,
        discount: 5,
        rating: 4.5,
        reviews: 210,
        image: bananaChips,
        description: "Crispy homemade banana chips made with fresh bananas",
        stock: 40
    },
    {
        id: 37,
        name: "Besan Ladoo",
        category: "homeMadeSnacks",
        price: 250,
        discount: 8,
        rating: 4.7,
        reviews: 180,
        image: besanLadoo,
        description: "Traditional homemade besan ladoo with pure ghee",
        stock: 30
    },
    {
        id: 38,
        name: "Shakkarpara",
        category: "homeMadeSnacks",
        price: 150,
        discount: 6,
        rating: 4.4,
        reviews: 145,
        image: shakkarpara,
        description: "Sweet and crunchy homemade shakkarpara snack",
        stock: 35
    },
    {
        id: 39,
        name: "Chivda Mix",
        category: "homeMadeSnacks",
        price: 140,
        discount: 7,
        rating: 4.6,
        reviews: 200,
        image: chivdaMix,
        description: "Light and spicy homemade chivda mixture",
        stock: 50
    },
    {
        id: 40,
        name: "Coconut Ladoo",
        category: "homeMadeSnacks",
        price: 220,
        discount: 10,
        rating: 4.8,
        reviews: 260,
        image: coconutLadoo,
        description: "Delicious coconut ladoos made with fresh coconut",
        stock: 25
    },
    {
        id: 41,
        name: "Mathri",
        category: "homeMadeSnacks",
        price: 160,
        discount: 5,
        rating: 4.3,
        reviews: 120,
        image: mathri,
        description: "Crunchy homemade mathri perfect for tea time",
        stock: 40
    },
    {
        id: 42,
        name: "Namak Para",
        category: "homeMadeSnacks",
        price: 130,
        discount: 6,
        rating: 4.4,
        reviews: 170,
        image: namakPara,
        description: "Savory and crispy namak para snack",
        stock: 45
    },
    {
        id: 43,
        name: "Til Gud Ladoo",
        category: "homeMadeSnacks",
        price: 200,
        discount: 9,
        rating: 4.7,
        reviews: 190,
        image: tilGudLadoo,
        description: "Healthy sesame and jaggery ladoos",
        stock: 30
    },
    {
        id: 44,
        name: "Peanut Chikki",
        category: "homeMadeSnacks",
        price: 110,
        discount: 5,
        rating: 4.5,
        reviews: 210,
        image: peanutChikki,
        description: "Crunchy peanut chikki made with jaggery",
        stock: 50
    },
    {
        id: 45,
        name: "Dry Fruit Ladoo",
        category: "homeMadeSnacks",
        price: 320,
        discount: 12,
        rating: 4.9,
        reviews: 300,
        image: dryFruitLadoo,
        description: "Healthy homemade ladoos with mixed dry fruits",
        stock: 20
    }
];

export default products;