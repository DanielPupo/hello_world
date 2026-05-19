import Link from "next/link"

export default function Header() {
    return(
        <header className="w-full h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-600">Meu projeto</h1>
            <nav className="flex space-x-6">
                <Link href={'/boasvindas'} className="text-sm font-medium text-slate-600 hover:text-blue-400">Boas Vindas</Link>
                <Link href={'/sobre'} className="text-sm font-medium text-slate-600 hover:text-blue-400">Sobre</Link>
                <Link href={'/contato'} className="text-sm font-medium text-slate-600 hover:text-blue-400">Contato</Link>
            </nav>
        </header>
    )
}