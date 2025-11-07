import { useState } from 'react';

export default function Button({ content, onClick }){
    const [style, setStyle] = useState('bg-blue-500 text-white px-4 py-2 rounded-md')

    return(
        <button onClick={onClick} className={style}>{content}</button>
    )
}