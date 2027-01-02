"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "pl" | "en";

const english: Record<string, string> = {
  "Strona główna": "Home",
  "Wróć na stronę główną": "Back to home",
  "Wybierz język": "Choose language",
  "Polski": "Polish",
  "Angielski": "English",
  "ZŁ": "PLN",
  "Otwórz menu": "Open menu",
  "Menu": "Menu",
  "Kawa": "Coffee",
  "O nas": "About us",
  "Kontakt": "Contact",
  "Moje konto": "My account",
  "Koszyk": "Cart",
  "MOJE KONTO": "MY ACCOUNT",
  "MOJE ZAMÓWIENIA": "MY ORDERS",
  "KOSZYK": "CART",
  "KASA": "CHECKOUT",
  "DZIĘKUJEMY": "THANK YOU",
  "ZAMÓWIENIE": "ORDER",
  "LOGOWANIE": "LOG IN",
  "REJESTRACJA": "SIGN UP",
  "EDYCJA KONTA": "EDIT ACCOUNT",
  "OPINIA": "REVIEW",
  "KAWA": "COFFEE",
  "O NAS": "ABOUT US",
  "KONTAKT": "CONTACT",
  "Zaloguj się": "Log in",
  "Zarejestruj się": "Create account",
  "Nie masz konta? Zarejestruj się": "Don't have an account? Sign up",
  "Masz już konto? Zaloguj się": "Already have an account? Log in",
  "Edytuj konto": "Edit account",
  "Wyloguj": "Log out",
  "Zapisz": "Save",
  "Zapisz dane": "Save details",
  "Zapisano": "Saved",
  "Moje zamówienia": "My orders",
  "Imię Nazwisko": "First and last name",
  "Imię Nazwisko:": "First and last name:",
  "Imię i nazwisko": "First and last name",
  "Wpisz imię i nazwisko": "Enter your first and last name",
  "Wpisz adres email": "Enter your email address",
  "Numer telefonu": "Phone number",
  "Adres": "Address",
  "Wpisz adres zamieszkania": "Enter your street address",
  "Miasto, ulica, kod pocztowy": "City, street, postal code",
  "Hasło": "Password",
  "Powtórz hasło": "Confirm password",
  "Co najmniej 8 znaków, wielka litera i znak specjalny (np. !, @, #).": "At least 8 characters, one uppercase letter, and one special character (e.g. !, @, #).",
  "Nieprawidłowe hasło. Wpisz takie samo hasło jak w pierwszym polu.": "Passwords don't match. Enter the same password in both fields.",
  "Hasło musi mieć co najmniej 8 znaków, jedną wielką literę i jeden znak specjalny.": "Password must be at least 8 characters long and include an uppercase letter and a special character.",
  "Email lub hasło są nieprawidłowe.": "Email or password is incorrect.",
  "Nie pamiętasz hasła? Odzyskaj je przez e-mail": "Forgot your password? Reset it by email",
  "ODZYSKIWANIE HASŁA": "PASSWORD RECOVERY",
  "Odzyskiwanie hasła": "Password recovery",
  "Podaj adres email przypisany do konta.": "Enter the email address linked to your account.",
  "Wyślij kod": "Send code",
  "Wpisz 6-cyfrowy kod wysłany na adres:": "Enter the 6-digit code sent to:",
  "Podgląd interfejsu: wysyłka i sprawdzanie kodu zostaną podłączone później.": "Interface preview: email delivery and code verification will be connected later.",
  "6-cyfrowy kod": "6-digit code",
  "Potwierdź kod": "Confirm code",
  "Wpisz 6-cyfrowy kod.": "Enter the 6-digit code.",
  "Wprowadź nowe hasło do konta.": "Enter a new password for your account.",
  "Nowe hasło": "New password",
  "Powtórz nowe hasło": "Repeat new password",
  "Zapisz nowe hasło": "Save new password",
  "Nie znaleźliśmy konta z tym adresem email.": "We couldn't find an account with this email address.",
  "Hasło zostało zmienione.": "Your password has been changed.",
  "Pozostajesz zalogowany na stronie.": "You will stay logged in.",
  "Przejdź do konta": "Go to my account",
  "Wróć do logowania": "Back to log in",
  "Kod": "Code",
  "Krok": "Step",
  "z 3": "of 3",
  "Email": "Email",
  "Imię": "Name",
  "Ocena": "Rating",
  "Twoje imię": "Your name",
  "Twoja opinia": "Your review",
  "Napisz opinię": "Write a review",
  "Wyślij opinię": "Submit review",
  "Dodaj opinię": "Write a review",
  "Zobacz opinię": "View review",
  "Moja opinia": "My review",
  "Dziękujemy za opinię!": "Thank you for your review!",
  "Twoja opinia o kawie ": "Your review of ",
  " została dodana.": " has been added.",
  "świetna": "excellent",
  "dobra": "good",
  "przeciętna": "average",
  "słaba": "poor",
  "bardzo słaba": "very poor",
  "Aromaty:": "Tasting notes:",
  "Kawa:": "Coffee:",
  "Rozmiar": "Size",
  "Mielenie": "Grind",
  "Kawa ziarnista": "Whole bean",
  "Mielona pod espresso": "Ground for espresso",
  "Mielona pod przelew": "Ground for filter",
  "Dodano do koszyka": "Added to cart",
  "Przejdź do koszyka": "Go to cart",
  "Dodaj do koszyka": "Add to cart",
  "Opis:": "Description:",
  "Skład:": "Ingredients:",
  "Rekomendowane metody parzenia:": "Recommended brew methods:",
  "Opinie (": "Reviews (",
  "):": "):",
  "Średnia ocena:": "Average rating:",
  "Ocena: ": "Rating: ",
  " na 5": " out of 5",
  "Brak opinii o tej kawie. Dodaj pierwszą!": "No reviews for this coffee yet. Be the first!",
  "Informacje o wyborze mielenia": "Grinding options information",
  "Całe ziarna. Zmiel je tuż przed parzeniem, aby kawa zachowała świeżość i aromat.": "Whole beans. Grind just before brewing to preserve the coffee's freshness and aroma.",
  "Drobny przemiał do ekspresu ciśnieniowego i kawiarki.": "Fine grind for espresso machines and moka pots.",
  "Średni przemiał do metod przelewowych, takich jak drip i Chemex.": "Medium grind for pour-over methods such as drip and Chemex.",
  "Wybierz kawę": "Choose a coffee",
  "Twój koszyk jest pusty.": "Your cart is empty.",
  "Wybrano": "Selected",
  "Rozmiar:": "Size:",
  "Mielenie:": "Grind:",
  "Liczba:": "Quantity:",
  "Zmniejsz ilość": "Decrease quantity",
  "Zwiększ ilość": "Increase quantity",
  "Suma:": "Total:",
  "Przejdź do kasy": "Proceed to checkout",
  "Musisz wybrać przynajmniej jedną pozycję.": "Please select at least one item.",
  "DANE ODBIORCY": "CUSTOMER DETAILS",
  "DOSTAWA": "DELIVERY",
  "OPŁATA": "PAYMENT",
  "Miasto": "City",
  "Ulica i numer domu": "Street and house number",
  "Kod pocztowy": "Postal code",
  "Wybierz metodę płatności": "Choose a payment method",
  "Przelew online": "Online transfer",
  "Karta płatnicza": "Credit or debit card",
  "Wszystkie pola są obowiązkowe.": "All fields are required.",
  "Zamawiam i płacę": "Place order and pay",
  "Dziękujemy za zakupy!": "Thank you for your purchase!",
  "Twoje zamówienie zostało przyjęte.": "Your order has been received.",
  "Zamówienie #": "Order #",
  "Zamówienie #1": "Order #1",
  "Status: zrealizowane": "Status: completed",
  "Szczegóły zamówienia": "Order details",
  "Guatemala Antigua · Ethiopia Djimmah · Brazil Santos": "Guatemala Antigua · Ethiopia Djimmah · Brazil Santos",
  "Guatemala Antigua · 250 g": "Guatemala Antigua · 250 g",
  "Ethiopia Djimmah · 250 g": "Ethiopia Djimmah · 250 g",
  "Brazil Santos · 250 g": "Brazil Santos · 250 g",
  "Antigua, Gwatemala": "Antigua, Guatemala",
  "Djimmah, Etiopia": "Djimmah, Ethiopia",
  "Santos, Brazylia": "Santos, Brazil",
  "gorzka czekolada, karmel, pomarańcza, orzech laskowy": "dark chocolate, caramel, orange, hazelnut",
  "owoce leśne, cytrusy, czekolada": "forest fruits, citrus, chocolate",
  "czekolada, orzech, karmel": "chocolate, nuts, caramel",
  "Kolumbia": "Colombia",
  "czekolada, karmel, czerwone jabłko": "chocolate, caramel, red apple",
  "Zbalansowana kawa o nutach czekolady, karmelu i czerwonego jabłka, z łagodną kwasowością i słodkim finiszem.": "A balanced coffee with notes of chocolate, caramel, and red apple, gentle acidity, and a sweet finish.",
  "Colombia Excelso to zbalansowana kawa o przyjemnej słodyczy karmelu i czekolady, uzupełnionej nutą czerwonego jabłka. Ma łagodną kwasowość i pełne body. Sprawdzi się w espresso, kawiarce oraz metodach przelewowych.": "Colombia Excelso is a balanced coffee with pleasant caramel and chocolate sweetness, complemented by a note of red apple. It has gentle acidity and a full body, and works well as espresso, in a moka pot, or with pour-over methods.",
  "Klasyczna kawa z regionu Antigua w Gwatemali, uprawiana na żyznych glebach wulkanicznych. Charakteryzuje się aksamitnym ciałem, bogatym aromatem oraz wyraźną słodyczą.": "A classic coffee from Guatemala's Antigua region, grown in rich volcanic soil. It has a velvety body, rich aroma, and pronounced sweetness.",
  "Wyrazista kawa o owocowym aromacie, lekkiej kwasowości i słodkim finiszu.": "A bold coffee with fruity aromas, gentle acidity, and a sweet finish.",
  "Pełna i słodka kawa o niskiej kwasowości, idealna na co dzień.": "A full-bodied, sweet coffee with low acidity, perfect for every day.",
  "Guatemala Antigua to klasyczna kawa pochodząca z jednego z najbardziej prestiżowych regionów uprawy kawy w Gwatemali. Uprawiana na wysokości 1500–1700 m n.p.m. na żyznych glebach wulkanicznych, charakteryzuje się wyjątkową głębią smaku i doskonałą równowagą. W filiżance dominują nuty gorzkiej czekolady, karmelu, pomarańczy oraz orzecha laskowego. Kawa ma aksamitne body, wyraźną słodycz i długi, przyjemny finisz, dzięki czemu doskonale sprawdza się zarówno w espresso, jak i w metodach alternatywnych.": "Guatemala Antigua is a classic coffee from one of Guatemala's most renowned growing regions. Grown at 1,500–1,700 metres above sea level in fertile volcanic soil, it offers remarkable depth and balance. Expect notes of dark chocolate, caramel, orange, and hazelnut, with a velvety body, clear sweetness, and a long, pleasant finish. It works beautifully as espresso or in alternative brewing methods.",
  "Ethiopia Djimmah pochodzi z kolebki kawy. Ziarna dojrzewają na wysoko położonych plantacjach, gdzie chłodniejsze noce i żyzne gleby pozwalają rozwinąć złożony aromat. W filiżance znajdziesz soczyste owoce, cytrusową świeżość i delikatną czekoladową słodycz. Świetnie smakuje w przelewie oraz jako lekkie espresso.": "Ethiopia Djimmah comes from the birthplace of coffee. The beans mature on high-altitude farms, where cool nights and fertile soil help develop a complex aroma. The cup brings juicy fruit, fresh citrus, and a delicate chocolate sweetness. It tastes great as filter coffee or a lighter espresso.",
  "Brazil Santos to zbalansowana kawa o przyjemnej, czekoladowo-orzechowej słodyczy. Niska kwasowość i pełne body sprawiają, że doskonale nadaje się do espresso, kawiarki i ekspresu ciśnieniowego. To uniwersalny wybór na każdą porę dnia.": "Brazil Santos is a balanced coffee with pleasant chocolate and nut sweetness. Its low acidity and full body make it ideal for espresso, moka pots, and espresso machines. An easy choice for any time of day.",
  "Jesteśmy ojcem i synem, którzy zaczynali w parkach Warszawy, parząc kawę w naszych mobilnych kawiarniach na rowerze i obserwując, jak jedna filiżanka potrafi odmienić czyjś dzień. Z czasem poczuliśmy, że chcemy nie tylko przygotowywać kawę, ale też kształtować jej charakter.": "We are a father and son who started out in Warsaw's parks, brewing coffee from our mobile bicycle cafés and seeing how one cup could brighten someone's day. Over time, we realised we wanted not only to prepare coffee, but also to shape its character.",
  "Pracujemy wyłącznie z ziarnem klasy speciality — takim, które naturalnie niesie w sobie słodycz, czystość i głębię. Podczas wypalania staramy się wydobyć pełne bogactwo smaku: intensywność, niuanse i tę iskrę, do której ludzie chętnie wracają.": "We work exclusively with specialty-grade beans that naturally carry sweetness, clarity, and depth. Through roasting, we bring out their full range of flavour: intensity, nuance, and that spark people love to come back to.",
  "Nasza kawa to energia miasta, rodzinne zaangażowanie i pragnienie, by smak był naprawdę żywy.": "Our coffee brings together the city's energy, a family's dedication, and a desire to make every flavour truly come alive.",
  "Rodzinny zespół Ferragosto Caffè": "The Ferragosto Caffè family team",
  "Kawa specialty Ferragosto Caffè": "Ferragosto Caffè specialty coffee",
  "Numer telefonu: ": "Phone: ",
  "email": "email",
  "Wybierz jedną z dostępnych opcji.": "Choose one of the available options.",
  "To pole jest wymagane.": "This field is required.",
  "Wpisz prawidłowy adres e-mail.": "Enter a valid email address.",
  "Wpisz prawidłowy adres strony.": "Enter a valid website address.",
  "Wpisz wartość zgodną z wymaganym formatem.": "Enter a value in the required format.",
  "Wpisz prawidłową wartość.": "Enter a valid value.",
  "Sprawdź wpisane dane.": "Check the information you entered.",
};

type LocaleContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (text: string) => string };
const LocaleContext = createContext<LocaleContextValue>({ locale: "pl", setLocale: () => undefined, t: (text) => text });

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pl");
  useEffect(() => {
    const stored = localStorage.getItem("ferragosto-locale");
    if (stored === "en" || stored === "pl") setLocaleState(stored);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = locale === "en"
      ? "Ferragosto Caffè | Specialty coffee"
      : "Ferragosto Caffè | Kawa specialty";
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", locale === "en"
      ? "Discover exceptional specialty coffee from Ferragosto Caffè."
      : "Poznaj wyjątkową kawę specialty od Ferragosto Caffè.");
  }, [locale]);
  const setLocale = (next: Locale) => {
    localStorage.setItem("ferragosto-locale", next);
    setLocaleState(next);
  };
  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale,
    t: (text) => {
      if (locale !== "en") return text;
      if (english[text]) return english[text];
      const tooShort = text.match(/^Wpisz co najmniej (\d+) znaków\.$/);
      if (tooShort) return `Enter at least ${tooShort[1]} characters.`;
      const tooLong = text.match(/^Wpisz nie więcej niż (\d+) znaków\.$/);
      if (tooLong) return `Enter no more than ${tooLong[1]} characters.`;
      const minValue = text.match(/^Wpisz wartość nie mniejszą niż (.+)\.$/);
      if (minValue) return `Enter a value of at least ${minValue[1]}.`;
      const maxValue = text.match(/^Wpisz wartość nie większą niż (.+)\.$/);
      if (maxValue) return `Enter a value no greater than ${maxValue[1]}.`;
      return text;
    },
  }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
