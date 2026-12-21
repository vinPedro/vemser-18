import { io } from "next/cache";

export default async function Footer() {
    await io();
    return (
        <footer className="bg-middle-ground py-6">
            <div>
                <p className="text-center text-sm">
                    &copy; {new Date().getFullYear()} Descomplicando React/Next.js. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
}