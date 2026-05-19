import Link from "next/link";

export default function Sobre() {
    return (
        <div className="flex flex-col h-screen justify-center items-center">
            <h1 className="text-blue-700 text-4xl">Olá, devs!</h1>
            <br />
            <p>Esse é um site para devs, dispostos a aprender e voluir seus conhecimentos em React!</p>
            <br />
             <Link href={"/"}>Home</Link>
        </div>
    );
}