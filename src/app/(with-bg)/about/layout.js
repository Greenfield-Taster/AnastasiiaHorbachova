import "../../globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
    title: "Anastasiia Horbachova - Hello World",
};

export default function AboutLayout({ children }) {
    return (
        <main className="main-aboutpage">
            {children}
        </main>
    );
}
