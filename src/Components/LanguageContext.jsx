import React, { createContext, useState } from "react";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("EN");

  // Text translations
  const texts = {
    EN: {
      helloSignIn: "Hello, sign in",
      accountLists: "Account & Lists",
      returns: "Returns",
      orders: "& Orders",
      signIn: "Sign In",
      newCustomer: "New customer?",
      startHere: "Start here.",
      createAccount: "Create Account",
      yourLists: "Your Lists",
      createList: "Create a List",
      findList: "Find a List",
      yourAccount: "Your Account",
      account: "Account",
      wishlist: "Wishlist",
      ordersText: "Orders",
      recommendations: "Recommendations",
    },
    HI: {
      helloSignIn: "नमस्ते, साइन इन करें",
      accountLists: "खाता और सूचियाँ",
      returns: "वापसी",
      orders: "& आदेश",
      signIn: "साइन इन करें",
      newCustomer: "नए ग्राहक?",
      startHere: "यहाँ शुरू करें।",
      createAccount: "खाता बनाएँ",
      yourLists: "आपकी सूचियाँ",
      createList: "सूची बनाएँ",
      findList: "सूची खोजें",
      yourAccount: "आपका खाता",
      account: "खाता",
      wishlist: "विशलिस्ट",
      ordersText: "आदेश",
      recommendations: "सिफारिशें",
    },
    TA: {
      helloSignIn: "வணக்கம், உள்நுழைக",
      accountLists: "கணக்கு மற்றும் பட்டியல்கள்",
      returns: "திரும்புதல்கள்",
      orders: "& ஆர்டர்கள்",
      signIn: "உள்நுழைக",
      newCustomer: "புதிய வாடிக்கையாளர்?",
      startHere: "இங்கே தொடங்கவும்.",
      createAccount: "கணக்கு உருவாக்கவும்",
      yourLists: "உங்கள் பட்டியல்கள்",
      createList: "பட்டியலை உருவாக்கவும்",
      findList: "பட்டியலை கண்டுபிடிக்கவும்",
      yourAccount: "உங்கள் கணக்கு",
      account: "கணக்கு",
      wishlist: "விஷ்லிஸ்ட்",
      ordersText: "ஆர்டர்கள்",
      recommendations: "பரிந்துரைகள்",
    },
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, texts: texts[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};
