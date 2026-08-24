import "./globals.css";
import NavBar from "./components/navbar";


export default function RootLayout(props: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <NavBar />
        {props.children}
      </body>
    </html>
  );
}