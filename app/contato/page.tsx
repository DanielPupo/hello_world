import Link from "next/link";

export default function Contato() {
    return (
        <div className="flex flex-col h-screen justify-center items-center">
            <h1 className="text-blue-700 text-4xl">Informações de contato:</h1>
            <br />
            <p>Email: daniel.pupo.senai@gmail.com</p>
            <p> Número: 15 996861985</p>
            <br />
            <Link href={"/"}>Home</Link>
        </div>
    );
}