import "./globals.css";

export const metadata = {
    title: "Stress Monitoring System",
    description: "Monitor stress based on HR, GSR, and Temperature",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
