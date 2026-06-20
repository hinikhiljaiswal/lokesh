import "./globals.css";

export const metadata = {
  title: "Urban Hommes | Builder & Property Dealer",
  description:
    "Urban Hommes offers property sale, renting, purchase, collaboration, flats, plots, farm houses and kothi dealing."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
