interface Props{
    value:string;
    onChange:(
        event:React.ChangeEvent<HTMLInputElement>
    ) => void;
}

export default function SearchBar({value,onChange,}:Props){
    return (
        <div className="w-full">
            <input
             type="text"
             placeholder="Search movies..."
             value={value}
             onChange={onChange}
             className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-red-500"
            />
        </div>
    );
}