interface Tituloprops {
    titulo: string;
    subtitulo: string;
}

export default function Titulo(props:Tituloprops){
    
    return(
        <div className="text-xl font-bold text-blue-600 flex flex-col flex-1 justify-center iems">
            <h1>Página Inicial</h1>
            <h4>Confira todas as funcionalidades</h4>
        </div>
    );
}