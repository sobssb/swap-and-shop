const NavBarLinkListNames = () => {
  // stored some nav links here for the watch list dropdown and also my shop
  // used in the Nav.jsx
  const watchListLinks = [
    { name: "Link one", url: "/" },
    { name: "Link two", url: "/" },
    { name: "Link three", url: "/" },
  ];
  const myShopLinks = [
    { name: "Summary", url: "/summary" },
    { name: "Recently Viewed", url: "/recentView" },
    { name: "Bids/Offers", url: "/bidsOffers" },
    { name: "Watchlist", url: "/watchlist" },
    { name: "Purchase History", url: "/purchaseHistory" },
    { name: "Buy Again", url: "/buyAgain" },
    { name: "Selling", url: "/selling" },
    { name: "Saved Feed", url: "/savedFeed" },
    { name: "Saved Searches", url: "/savedSearches" },
    { name: "Saved Sellers", url: "/savedSellers" },
    { name: "Payments", url: "/payments" },
    { name: "My Garage", url: "/myGarage" },
    { name: "Preferences", url: "/preferences" },
    { name: "My Collection", url: "/myCollection" },
    { name: "Messages", url: "/messages" },
    { name: "PSA Vault", url: "/psaVault" },
    { name: "Issue Resolution Center", url: "/issueResolutionCenter" },
  ];

  const allCategories = [
    { name: "Saved", url: "/saved" },
    { name: "Electronics", url: "/" },
    { name: "Motors", url: "/" },
    { name: "Fashion", url: "/" },
    { name: "Collectablles & Art", url: "/" },
    { name: "Sports", url: "/" },
    { name: "Health & Beauty", url: "/" },
    { name: "Industrial Equipment", url: "/" },
    { name: "Home & Garden", url: "/" },
    { name: "Saved", url: "/" },
    { name: "Electronics", url: "/" },
    { name: "Motors", url: "/" },
    { name: "Fashion", url: "/" },
    { name: "Collectablles & Art", url: "/" },
    { name: "Sports", url: "/" },
    { name: "Health & Beauty", url: "/" },
    { name: "Industrial Equipment", url: "/" },
    { name: "Home & Garden", url: "/" },
  ];

  const navCategories = [
    {
      name: "Electronics",
      url: `/searchedProduct?q=${encodeURIComponent("electronics")}`,
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/searchedProduct?q=${encodeURIComponent("head-phone")}`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Motors",
      url: "/",
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Fashion",
      url: `/searchedProduct?q=${encodeURIComponent("fashion")}`,
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Collectablles & Art",
      url: "/",
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Sports",
      url: "/",
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Health & Beauty",
      url: `/searchedProduct?q=${encodeURIComponent("Health & Safety")}`,
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Industrial Equipment",
      url: "/",
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories isn't it",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
    {
      name: "Home & Garden",
      url: "/",
      img: "/assets/backgroundBanner.png",
      categories: [
        {
          text: "Apple",
          url: `/searchedProduct?q=${encodeURIComponent("apple")}`,
        },
        {
          text: "Samsung",
          url: `/searchedProduct?q=${encodeURIComponent("samsung")}`,
        },
        {
          text: "Portable audio and headphones",
          url: `/`,
        },
        {
          text: "Smart watches",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
        {
          text: "Sell on Swap & Shop",
          url: `/searchedProduct?q=${encodeURIComponent("/")}`,
        },
      ],
      popular: [
        "Smartphones and accessories for try",
        "Video games and consoles",
        "Computers and tablets",
        "Cameras and photo",
        "Camera drones",
        "Refurbished",
        "Smart home",
      ],
    },
  ];

  return { watchListLinks, myShopLinks, allCategories, navCategories };
};

export default NavBarLinkListNames;
