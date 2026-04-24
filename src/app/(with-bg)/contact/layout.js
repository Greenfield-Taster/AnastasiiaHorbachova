import "../../globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
    title: "Anastasiia Horbachova - Let's Connect",
};

export default function ContactLayout({ children }) {
    return (
        <main className="main-aboutpage">
            {children}
        </main>
    );
}
