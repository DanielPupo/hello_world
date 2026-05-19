import Link from "next/link";

export default function BoasVindas() {
    const nome = "João"
    const mensagem = "Bom dia"
    return (
        <div className="flex flex-col h-screen justify-center items-center">
            <h1 className="text-blue-700 text-4xl">{mensagem} {nome} </h1>
            <br />
            <p>Bem vindo ao curso de React com Next.JS</p>
            <br />
            <Link href={"/"}>Home</Link>
        </div>
    );
}