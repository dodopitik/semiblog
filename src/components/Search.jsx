import { useState } from "react";

function Search (props) {
    const [search, setSearch] = useState("")

       const onSearchChange = () => {
            props.onSearchChange(search)
        }

    return (
        <>
            <div>cari artikel : <input onChange={e => setSearch(e.target.value)} />
            <button onClick={onSearchChange}>cari</button>
             </div>
            
            <small>ditemukan {props.totalPosts} data dengan kata {search} </small>
            
        </>
    )
}
export default Search;