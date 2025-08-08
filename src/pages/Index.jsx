import postsData from "../posts.json"
import Article from "../components/Article";
import { useState } from "react";
import Search from "../components/Search";

function Homepage() {
    const[posts, setPosts] = useState(postsData)
    const[totalPosts, setTotalPosts] = useState(0)

    const onSearchChange = (value) => {
        const filteredPosts = postsData.filter((item) => item.title.includes(value))
        setPosts(filteredPosts)
        setTotalPosts(filteredPosts.length)
    }
    return (

        <>
        <h3>
            Simple Blog
        </h3>
       <Search onSearchChange={onSearchChange} totalPosts={totalPosts}></Search>
            {
                posts.map((props, index) => (
                    <Article {...props} key={index} />
                ))}
        </>
    )
}
export default Homepage;