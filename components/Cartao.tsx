export default function Cartao(props: any) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm flex flex-col gap-4 border border-gray-100">
            <h1 className="text-xl font-bold text-gray-800 mb-2">Título do Cartão</h1>
            <p className="text-gray-600 text-sm mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam odio nesciunt officia ratione vitae veniam facilis ipsam, aliquid delectus nostrum quaerat assumenda iste similique. Dicta architecto vero nulla sint cum.
            </p>
            <div className="flex gap-2 justify-end">
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors">Ação</button>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded transition-colors">Cancelar</button>
                <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors">Excluir</button>
            </div>
        </div>
    );
}