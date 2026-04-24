import "../../globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
    title: "Projects",
};

export default function WorksLayout({ children }) {
    return (
        <main className="main-workspage">
            {children}
        </main>
    );
}
