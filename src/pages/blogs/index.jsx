
import { Link } from "react-router-dom"
import { useLoaderData } from "react-router-dom"
function Blogs() {
    const posts = useLoaderData()


   return (
    <>
    <h2>
        my blogs
    </h2>
    {posts.map((item, index) => ( 
    <div key={index}>
    <Link to={`/blog/${item.id}`}>-{item.title} </Link> </div>

    ) )}
    </>
   ) 
    
}
 export default Blogs