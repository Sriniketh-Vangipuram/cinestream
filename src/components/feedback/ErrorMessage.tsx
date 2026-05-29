interface Props{
    message:string;
}

export default function ErrorMessage({
    message,
}:Props){
    return(
        <div className="py-10 text-center text-red-400">
            {message}
        </div>
    )
}